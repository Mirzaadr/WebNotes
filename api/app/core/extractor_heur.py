from bs4 import BeautifulSoup
import html2text
from app.core.extractor_base import BaseExtractor

class HeuristicExtractor(BaseExtractor):
    def extract(self, html: str) -> str:
        soup = BeautifulSoup(html, "html.parser")

        # Remove unwanted elements
        for tag in soup(["header", "footer", "nav", "aside", "script", "style"]):
            tag.decompose()

        article = soup.find("article") or soup.find("body")

        h = html2text.HTML2Text()
        h.ignore_links = False
        h.ignore_images = False       # 👈 include images
        h.images_as_html = False      # 👈 render as Markdown ![]()
        h.body_width = 0              # 👈 no forced wrapping

        return h.handle(str(article).strip())
