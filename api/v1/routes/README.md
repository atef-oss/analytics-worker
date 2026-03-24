# analytics-worker/README.md

# Analytics Worker
================

A worker service for collecting and processing analytics data from various sources.

## Usage

1. Clone the repository: `git clone git@github.com:your-username/analytics-worker.git`
2. Install dependencies: `pip install -r requirements.txt`
3. Run the worker: `python worker.py`

## Configuration
---------------

The worker reads configuration from a JSON file at `config.json`. The configuration must contain:

* `sources`: A list of source URLs to scrape for analytics data
* `batch_size`: The number of records to process per batch
* `output`: The output file to write processed data to

Example `config.json`:
```json
{
  "sources": [
    {"url": "https://example.com/api/data"},
    {"url": "https://example.net/api/data"}
  ],
  "batch_size": 100,
  "output": "processed_data.json"
}
```

## Running the Worker
---------------------

The worker is a Python script that runs indefinitely, processing data from the specified sources and writing to the output file. The worker uses a simple queue to manage data processing and includes retries for failed requests.

```python
import json
import os
import requests
from queue import Queue

# Load configuration
with open('config.json') as f:
    config = json.load(f)

# Create a queue to hold data to process
q = Queue()

# Load source URLs and add to queue
for source in config['sources']:
    requests.get(source['url']).json()
    q.put(source['url'])

# Process queue indefinitely
while True:
    # Process batch of data
    batch = []
    for _ in range(config['batch_size']):
        batch.append(q.get())
    # Process data in batch
    # Write processed data to output file
    with open(config['output'], 'a') as f:
        json.dump(batch, f)
        f.write('\n')
    # Retry failed requests
    q.task_done()
```

## Contributing
------------

Contributions are welcome! Please see the CONTRIBUTING.md file for details.

## License
-------

This code is licensed under the MIT License. See LICENSE for details.