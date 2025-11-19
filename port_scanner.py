#!/usr/bin/env python3

import socket
import sys
from datetime import datetime

def main():
    """
    A simple port scanner for Termux.
    """
    if len(sys.argv) != 4:
        print("Usage: python port_scanner.py <host> <start_port> <end_port>")
        sys.exit()

    target = sys.argv[1]
    start_port = int(sys.argv[2])
    end_port = int(sys.argv[3])

    print("-" * 50)
    print("Scanning target: " + target)
    print("Time started: " + str(datetime.now()))
    print("-" * 50)

    try:
        for port in range(start_port, end_port + 1):
            s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            socket.setdefaulttimeout(1)
            result = s.connect_ex((target, port))
            if result == 0:
                print(f"Port {port}: Open")
            s.close()
    except KeyboardInterrupt:
        print("\nExiting program.")
        sys.exit()
    except socket.gaierror:
        print("Hostname could not be resolved.")
        sys.exit()
    except socket.error:
        print("Couldn't connect to server.")
        sys.exit()

    print("-" * 50)
    print("Scanning finished.")
    print("-" * 50)

if __name__ == "__main__":
    main()
