# Legacy - City Doctors Generator

This directory contains the original Python-based code generator that was part of the early City Doctors development.

## Overview

The legacy generator implements Verhoeff and Luhn algorithms to generate 23-character validation codes for card/document numbers.

### Features
- **Verhoeff Algorithm**: Advanced checksum validation
- **Luhn Algorithm**: Industry-standard credit card validation
- **Online BIN Validation**: Optional real-time validation against binlist service
- **Batch Generation**: Generate codes in bulk (up to 1000 at a time)
- **File Output**: Save validated codes to user-specified files

## Files

- `generator.py` - Main generator implementation
- `test_generator.py` - Unit tests using Python unittest framework

## Architecture

### Core Functions

#### Checksum Algorithms
- `calcsum(number)` - Calculate Verhoeff checksum
- `checksum(number)` - Validate Verhoeff checksum
- `is_luhn_valid(number)` - Validate Luhn algorithm
- `generate_luhn_digit(number_prefix)` - Generate Luhn check digit

#### Code Generation
- `generate_luhn_valid_number(prefix, length)` - Create Luhn-valid number
- `generate_code(prefix)` - Generate complete 23-character code
- `validateVerhoeff(number)` - Validate Verhoeff checksum
- `validate_generated_code(formatted_code)` - Full code validation

#### External Validation
- `validate_bin_online(bin_number)` - Check BIN against binlist service

#### Main Loop
- `main()` - Interactive CLI for code generation

## Running the Generator

### Requirements
- Python 3.x
- `requests` library for online BIN validation

### Usage

```bash
python3 generator.py
```

The script prompts for:
1. **Numeric prefix** (e.g., 4569)
2. **Quantity** to generate (1-1000)
3. **Output file path** (Termux storage guidance provided)
4. **Online validation** option (y/n)

### Example

```bash
$ python3 generator.py
============================================================
Generator (Termux Edition)
============================================================
Enter a numeric prefix (e.g., 4569): 4569
How many numbers to generate (e.g., 50, max 1000): 10
Enter the output file path (e.g., /sdcard/Download/Valid11_11_2025.txt): output.txt
Enable online validation for the first 16 digits? (y/n): n
```

## Testing

Run the test suite:

```bash
python3 -m pytest test_generator.py -v
```

Or with unittest:

```bash
python3 -m unittest test_generator.py
```

### Test Coverage

- Luhn algorithm validation
- Verhoeff algorithm validation
- Generated code validation
- Online BIN validation (mocked)
- Request exception handling

## Code Format

### 23-Character Format

The generated codes follow this structure:

```
XXXXXXXXXXXXXXXX|XXXX|XXX
Part 1: 16 chars (Luhn-valid)
Part 2: 4 chars (Month + Day)
Part 3: 3 chars (Verhoeff check digits)
```

### Example Output

```
4569123456789012|0226|123
```

## Termux Configuration

The script includes guidance for Termux users:

```bash
# First-time setup in Termux
termux-setup-storage
# Grant permission when prompted
# Then files can be saved to /sdcard/
```

## Integration with Monorepo

This legacy code is preserved as-is in the monorepo structure. If you need to:

1. **Migrate functionality**: Consider porting to backend API
2. **Run locally**: Use Python 3 environment directly
3. **Archive**: Keep in legacy folder for reference
4. **Remove**: Delete folder if no longer needed

## Future Considerations

### Potential Modernization
- Port to backend API as a service endpoint
- Create REST endpoint for code generation
- Add database storage for generated codes
- Implement authentication/authorization
- Create admin UI for bulk generation

### Example REST API

```typescript
// Backend implementation concept
POST /api/codes/generate
{
  "prefix": "4569",
  "count": 50,
  "enableOnlineValidation": false
}

Response:
{
  "codes": ["4569...|..|..", ...],
  "validated": true,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## Support

For questions about the legacy generator, refer to:
- Code comments in `generator.py`
- Test cases in `test_generator.py`
- Main project [README.md](../README.md)

## License

PROPRIETARY - All rights reserved
