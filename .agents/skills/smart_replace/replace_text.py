import os
import sys
import argparse
import re
import shutil
import json
import difflib
from datetime import datetime

# Force UTF-8 encoding for Windows terminal
if sys.stdout.encoding.lower() != 'utf-8':
    sys.stdout.reconfigure(encoding='utf-8')

DEFAULT_EXCLUDES = {'.git', 'node_modules', '.history', 'vendor', 'dist', 'build', 'quarantine', '.backup_replace', '.agents'}
MAX_FILE_SIZE = 500 * 1024 # 500 KB

def check_task_state():
    state_file = os.path.join(os.getcwd(), '.agents', 'task_state.json')
    if not os.path.exists(state_file):
        return
        
    try:
        with open(state_file, 'r', encoding='utf-8') as f:
            state = json.load(f)
    except Exception:
        return
        
    if state.get('phase') == 'pseudocode_pending':
        print("[BLOCKED] Pseudocode untuk task ini belum disetujui user.")
        print(f"Task: {state.get('task', 'Unknown')}")
        print("Minta user approve pseudocode dulu sebelum --apply bisa dijalankan.")
        sys.exit(1)

def find_project_root(start_path):
    current = os.path.abspath(start_path)
    while True:
        if os.path.exists(os.path.join(current, 'package.json')) or os.path.exists(os.path.join(current, '.git')):
            return current
        parent = os.path.dirname(current)
        if parent == current:
            return os.path.abspath(start_path)
        current = parent

def get_args():
    parser = argparse.ArgumentParser(description="Smart Replace (Pure Python Edition)")
    parser.add_argument("target_dir", help="Target directory (absolute path)")
    parser.add_argument("search_string", nargs="?", default="", help="String or pattern to search for")
    parser.add_argument("replace_string", nargs="?", default="", help="String to replace with")
    parser.add_argument("--search-file", help="Path to file containing search text", default=None)
    parser.add_argument("--replacement-file", help="Path to file containing replacement text", default=None)
    parser.add_argument("--ext", help="Comma-separated extensions to include (e.g. .js,.jsx)", default="")
    parser.add_argument("--regex", action="store_true", help="Treat search_string as a regular expression")
    parser.add_argument("--whole-word", action="store_true", help="Match whole words only")
    parser.add_argument("--fuzzy", action="store_true", help="Ignore minor whitespace and newline differences")
    parser.add_argument("--apply", action="store_true", help="Actually modify the files")
    return parser.parse_args()

def backup_file(filepath, backup_dir):
    rel_path = os.path.relpath(filepath, os.getcwd())
    backup_path = os.path.join(backup_dir, rel_path)
    os.makedirs(os.path.dirname(backup_path), exist_ok=True)
    shutil.copy2(filepath, backup_path)
    return backup_path

def show_diff(original, new_content):
    diff = difflib.unified_diff(
        original.splitlines(),
        new_content.splitlines(),
        fromfile='original',
        tofile='modified',
        lineterm=''
    )
    diff_text = '\n'.join(list(diff)[:20])
    if diff_text:
        print("--- Preview of changes ---")
        print(diff_text)
        print("--------------------------")

def main():
    args = get_args()

    if args.search_file:
        try:
            with open(args.search_file, 'r', encoding='utf-8') as f:
                args.search_string = f.read()
        except Exception as e:
            print(f"[ERROR] Could not read search file: {e}")
            sys.exit(1)
            
    if args.replacement_file:
        try:
            with open(args.replacement_file, 'r', encoding='utf-8') as f:
                args.replace_string = f.read()
        except Exception as e:
            print(f"[ERROR] Could not read replacement file: {e}")
            sys.exit(1)
            
    if not args.search_string:
        print("[ERROR] Search string cannot be empty.")
        sys.exit(1)
    
    if not os.path.exists(args.target_dir):
        print(f"[FAIL] Target directory not found: {args.target_dir}")
        sys.exit(1)
        
    exts = [e.strip() for e in args.ext.split(',')] if args.ext else []
    
    # Normalize CRLF to LF in search and replace strings
    args.search_string = args.search_string.replace('\r\n', '\n')
    args.replace_string = args.replace_string.replace('\r\n', '\n')
    
    pattern_str = args.search_string
    if not args.regex:
        if args.fuzzy:
            # Fuzzy match: ignore all whitespace/indent differences
            parts = pattern_str.split()
            escaped_parts = [re.escape(p) for p in parts]
            pattern_str = r'\s+'.join(escaped_parts)
        else:
            pattern_str = re.escape(pattern_str)
            
    if args.whole_word:
        pattern_str = r'\b' + pattern_str + r'\b'
        
    try:
        regex = re.compile(pattern_str)
    except re.error as e:
        print(f"[FAIL] Invalid regex: {e}")
        sys.exit(1)
        
    backup_dir = None
    if args.apply:
        check_task_state()
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        project_root = find_project_root(args.target_dir)
        backup_dir = os.path.join(project_root, '.backup_replace', timestamp)

    match_count = 0
    file_count = 0
    scanned_files = 0
    
    # Check if target is a file or directory
    if os.path.isfile(args.target_dir):
        files_to_scan = [(os.path.dirname(args.target_dir), os.path.basename(args.target_dir))]
    else:
        files_to_scan = []
        for root, dirs, files in os.walk(args.target_dir):
            dirs[:] = [d for d in dirs if d not in DEFAULT_EXCLUDES]
            for file in files:
                files_to_scan.append((root, file))

    for root, file in files_to_scan:
        if exts and not any(file.endswith(e) for e in exts):
            continue
        
        filepath = os.path.join(root, file)
        if os.path.getsize(filepath) > MAX_FILE_SIZE:
            continue
            
        scanned_files += 1
        
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                original_content = f.read()
        except UnicodeDecodeError:
            continue
            
        # Normalize CRLF to LF in content for uniform matching
        content = original_content.replace('\r\n', '\n')
            
        if regex.search(content):
            file_count += 1
            new_content, count = regex.subn(args.replace_string, content)
            match_count += count
            
            rel_path = os.path.relpath(filepath, find_project_root(args.target_dir))
            print(f"[WARN] Found {count} matches in {rel_path}")
            
            if not args.apply:
                show_diff(content, new_content)
            
            if args.apply:
                backup_file(filepath, backup_dir)
                # Write with LF to maintain consistency
                with open(filepath, 'w', encoding='utf-8', newline='\n') as f:
                    f.write(new_content)

    print(f"\n[OK] Scan selesai ({scanned_files} file dipindai). Menemukan {match_count} kecocokan di {file_count} file.")
    if not args.apply:
        print("\n💡 PROMPT UNTUK AI (Copy-Paste ini):")
        print('"Berdasarkan hasil dry-run di atas, tolong jalankan ulang perintah tersebut dengan menambahkan flag --apply untuk menerapkan perubahannya secara aman."')
    else:
        print(f"\n[INFO] Perubahan telah diterapkan ke {file_count} file. Backup tersimpan di: {backup_dir}")

if __name__ == "__main__":
    main()
