FROM python:3.14-alpine

WORKDIR /app

# Install build dependencies and upgrade pip
RUN apk add --no-cache --upgrade \
  gcc \
  musl-dev \
  libffi-dev \
  openssl-dev \
  && pip install --upgrade pip

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8001"]
