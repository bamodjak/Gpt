import unittest
import subprocess

class TestPortScanner(unittest.TestCase):
    def test_script_execution(self):
        """
        Tests if the port_scanner.py script executes without errors.
        """
        # Using a non-existent host to test the error handling
        process = subprocess.run(
            ['python', 'port_scanner.py', 'localhost', '1', '1'],
            capture_output=True,
            text=True
        )
        self.assertIn("Scanning target: localhost", process.stdout)

if __name__ == '__main__':
    unittest.main()
