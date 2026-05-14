.PHONY: setup dev dev-frontend dev-backend db-up

setup:
	cd frontend && npm install
	cd backend && npm install

dev-frontend:
	cd frontend && npm run dev

dev-backend:
	cd backend && npm run dev

db-up:
	docker-compose up -d
