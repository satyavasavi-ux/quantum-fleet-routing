.PHONY: setup dev build test lint docker-up docker-down clean

setup:
	cd backend && pip install -r requirements.txt
	cd frontend && npm install

dev-backend:
	cd backend && uvicorn app.main:app --reload --port 8000

dev-frontend:
	cd frontend && npm run dev

build:
	cd frontend && npm run build

test:
	cd backend && pytest
	cd frontend && npm test

docker-up:
	docker-compose up -d --build

docker-down:
	docker-compose down

clean:
	rm -rf frontend/dist frontend/node_modules backend/__pycache__
