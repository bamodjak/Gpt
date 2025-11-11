#!/usr/bin/env python3

import random
import sys
import os
import requests

# ... (Verhoeff and Luhn algorithm implementations)
verhoeff_table_d = (
    (0,1,2,3,4,5,6,7,8,9),
    (1,2,3,4,0,6,7,8,9,5),
    (2,3,4,0,1,7,8,9,5,6),
    (3,4,0,1,2,8,9,5,6,7),
    (4,0,1,2,3,9,5,6,7,8),
    (5,9,8,7,6,0,4,3,2,1),
    (6,5,9,8,7,1,0,4,3,2),
    (7,6,5,9,8,2,1,0,4,3),
    (8,7,6,5,9,3,2,1,0,4),
    (9,8,7,6,5,4,3,2,1,0))
verhoeff_table_p = (
    (0,1,2,3,4,5,6,7,8,9),
    (1,5,7,6,2,8,3,0,9,4),
    (5,8,0,3,7,9,6,1,4,2),
    (8,9,1,6,0,4,3,5,2,7),
    (9,4,5,3,1,2,6,8,7,0),
    (4,2,8,6,5,7,3,9,0,1),
    (2,7,9,3,8,0,6,4,1,5),
    (7,0,4,6,9,1,3,2,5,8))
verhoeff_table_inv = (0,4,3,2,1,5,6,7,8,9)

def calcsum(number):
    c = 0
    for i, item in enumerate(reversed(str(number))):
        c = verhoeff_table_d[c][verhoeff_table_p[(i+1)%8][int(item)]]
    return verhoeff_table_inv[c]

def checksum(number):
    c = 0
    for i, item in enumerate(reversed(str(number))):
        c = verhoeff_table_d[c][verhoeff_table_p[i % 8][int(item)]]
    return c

def generateVerhoeff(number):
    return "%s%s" % (number, calcsum(number))

def validateVerhoeff(number):
    return checksum(number) == 0

def is_luhn_valid(number):
    s = [int(i) for i in str(number)]
    for i in range(len(s) - 2, -1, -2):
        s[i] *= 2
        if s[i] > 9:
            s[i] -= 9
    return sum(s) % 10 == 0

def generate_luhn_digit(number_prefix):
    s = [int(i) for i in str(number_prefix) + '0']
    for i in range(len(s) - 2, -1, -2):
        s[i] *= 2
        if s[i] > 9:
            s[i] -= 9
    luhn_sum = sum(s)
    check_digit = (10 - (luhn_sum % 10)) % 10
    return check_digit

def generate_luhn_valid_number(prefix, length=16):
    len_prefix = len(str(prefix))
    len_random = length - len_prefix - 1
    random_part = ''.join([str(random.randint(0, 9)) for _ in range(len_random)])
    number_prefix = str(prefix) + random_part
    check_digit = generate_luhn_digit(number_prefix)
    return number_prefix + str(check_digit)

def generate_code(prefix):
    luhn_part = generate_luhn_valid_number(prefix, 16)
    month = f"{random.randint(1, 12):02d}"
    day = str(random.randint(26, 30))
    random_part_2 = ''.join([str(random.randint(0, 9)) for _ in range(2)])
    base_for_verhoeff = luhn_part + month + day + random_part_2
    verhoeff_part = generateVerhoeff(base_for_verhoeff)
    part1 = verhoeff_part[0:16]
    part2 = verhoeff_part[16:20]
    part3 = verhoeff_part[20:23]
    return f"{part1}|{part2}|{part3}"

def validate_generated_code(formatted_code):
    parts = formatted_code.split('|')
    luhn_part = parts[0]
    full_number = "".join(parts)
    if len(luhn_part) != 16 or not is_luhn_valid(luhn_part):
        return False
    if len(full_number) != 23 or not validateVerhoeff(full_number):
        return False
    return True

def validate_bin_online(bin_number):
    if len(bin_number) < 8:
        return False

    bin_to_check = bin_number[:8]

    try:
        url = f"https://lookup.binlist.net/{bin_to_check}"
        headers = {"Accept-Version": "3"}
        response = requests.get(url, headers=headers)

        if response.status_code == 200:
            return True
        else:
            return False

    except requests.exceptions.RequestException:
        return False

def main():
    print("============================================================")
    print("Generator (Termux Edition)")
    print("============================================================")

    while True:
        prefix = input("Enter a numeric prefix (e.g., 4569): ")
        if prefix.isdigit():
            break
        else:
            print("Invalid input. Please enter a numeric prefix.")

    while True:
        try:
            count = int(input("How many numbers to generate (e.g., 50, max 1000): "))
            if 1 <= count <= 1000:
                break
            else:
                print("Please enter a number between 1 and 1000.")
        except ValueError:
            print("Invalid input. Please enter a valid number.")

    while True:
        output_file = input("Enter the output file path (e.g., /sdcard/Download/Valid11_11_2025.txt): ")
        if output_file:
            if output_file.startswith("/sdcard") and not os.path.exists(os.path.expanduser("~/storage")):
                print("\nWarning: Termux storage may not be set up.")
                print("Please run 'termux-setup-storage' once and grant permission.")
            break
        else:
            print("Output file path cannot be empty.")

    online_check = False
    while True:
        enable_online_check = input("Enable online validation for the first 16 digits? (y/n): ").lower()
        if enable_online_check in ['y', 'n']:
            if enable_online_check == 'y':
                online_check = True
            break
        else:
            print("Invalid input. Please enter 'y' or 'n'.")

    print("\nGenerating and validating codes...")
    valid_codes = []

    try:
        with open(output_file, 'w') as f:
            while len(valid_codes) < count:
                generated_code = generate_code(prefix)

                if validate_generated_code(generated_code):
                    if online_check:
                        luhn_part = generated_code.split('|')[0]
                        if validate_bin_online(luhn_part):
                            valid_codes.append(generated_code)
                            f.write(generated_code + '\n')
                            print(f"({len(valid_codes)}/{count}) Valid code found: {generated_code}")
                    else:
                        valid_codes.append(generated_code)
                        f.write(generated_code + '\n')
                        print(f"({len(valid_codes)}/{count}) Valid code found: {generated_code}")

        print(f"\nSuccessfully generated and validated {count} codes.")
        print(f"Results saved to {output_file}")

    except Exception as e:
        print(f"\nAn error occurred: {e}")
        print("Please check the file path and permissions.")

if __name__ == "__main__":
    main()
