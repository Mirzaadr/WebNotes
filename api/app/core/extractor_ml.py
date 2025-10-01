from .extractor_base import BaseExtractor

class MLExtractor(BaseExtractor):
    def extract(self, html: str) -> str:
        # TODO: implement ML pipeline
        return "## Extracted content (ML placeholder)"
