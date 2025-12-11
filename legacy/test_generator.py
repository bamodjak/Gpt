import unittest
from unittest.mock import patch, Mock
import requests
import sys
from pathlib import Path

# Add legacy directory to path for imports
sys.path.insert(0, str(Path(__file__).parent))

from generator import is_luhn_valid, validateVerhoeff, generate_code, validate_generated_code, validate_bin_online

class TestGenerator(unittest.TestCase):

    def test_luhn_validation(self):
        self.assertTrue(is_luhn_valid(49927398716))
        self.assertFalse(is_luhn_valid(49927398717))

    def test_verhoeff_validation(self):
        self.assertTrue(validateVerhoeff(2363))
        self.assertFalse(validateVerhoeff(2364))

    def test_generated_code_validation(self):
        # Generate a single code with a known prefix
        prefix = "4569"
        generated_code = generate_code(prefix)

        # Validate the generated code
        self.assertTrue(validate_generated_code(generated_code))

        # Test with an invalid code
        invalid_code = "1234567890123456|0126|123"
        self.assertFalse(validate_generated_code(invalid_code))

    @patch('requests.get')
    def test_validate_bin_online_success(self, mock_get):
        # Mock a successful API response
        mock_response = Mock()
        mock_response.status_code = 200
        mock_get.return_value = mock_response

        self.assertTrue(validate_bin_online("4571736012345678"))

    @patch('requests.get')
    def test_validate_bin_online_not_found(self, mock_get):
        # Mock a 404 Not Found response
        mock_response = Mock()
        mock_response.status_code = 404
        mock_get.return_value = mock_response

        self.assertFalse(validate_bin_online("1234567890123456"))

    @patch('requests.get')
    def test_validate_bin_online_request_exception(self, mock_get):
        # Mock a request exception
        mock_get.side_effect = requests.exceptions.RequestException

        self.assertFalse(validate_bin_online("4571736012345678"))

if __name__ == '__main__':
    unittest.main()
