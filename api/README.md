# Web2MD-API

**web2md** is a Python project that converts web pages into Markdown format. It fetches HTML content from a given URL and outputs a clean, readable Markdown file.

## Structure

```
web2md/
│── app/
│   │── __init__.py
│   │── main.py
│   │── config.py
│   │
│   ├── api/
│   │   └── routes_extract.py
│   │
│   └── core/
│       │── extractor_base.py
│       │── extractor_heur.py
│       │── extractor_ml.py   # stub for later
│       │── security.py
│── requests/
│── requirements.txt
│── Dockerfile
│── .env
│── README.md
```

## Features

- Fetches web pages via URL
- Converts HTML to Markdown
- Supports basic formatting (headings, lists, links, images, etc.)

## Installation

```bash
pip install -r requirements.txt
```

## Usage

```bash
uvicorn app.main:app --reload
```

## Requirements

- Python 3.7+
- requests
- beautifulsoup4
- markdownify
- Fastapi
- Pydantic

Install dependencies:

```bash
pip install -r requirements.txt
```

## License

MIT License

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.
