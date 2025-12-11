#!/usr/bin/env python
"""Test discovery script to run all tests including legacy tests."""

import sys
import unittest

if __name__ == '__main__':
    # Discover tests from legacy folder
    loader = unittest.TestLoader()
    suite = loader.discover('legacy', pattern='test_*.py')
    
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    
    # Exit with proper code
    sys.exit(0 if result.wasSuccessful() else 1)
