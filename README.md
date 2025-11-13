# replichain
“Self-healing deployer for automatic rollback”
Second test after stable tag ✅
 
# 🚀 RepliChain – Automated CI/CD Deployment Dashboard  
### Developer: Abhishek Pandey  

RepliChain is a **Dockerized CI/CD pipeline automation dashboard** that demonstrates how real-world DevOps systems track, deploy, and verify application updates in real time.  
It integrates **React (Frontend)**, **Node.js + Express (Backend)**, **MongoDB (Database)**, and **Docker Compose (Container Management)** to simulate an automated deployment tracking system.  

---

## 🧩 Project Overview  
RepliChain allows DevOps engineers or developers to:
- View the **current deployment status** (Running / Failed)
- Log **version history** of deployments
- Store deployment records in **MongoDB**
- Serve both backend and frontend using **Docker containers**
- Maintain a **self-healing Docker environment** (containers restart automatically)
- Implement a **continuous integration workflow** using GitHub Actions  

---

## ⚙️ Tech Stack  

| Component | Technology |
|------------|-------------|
| **Frontend** | React.js (Dashboard UI) |
| **Backend** | Node.js + Express |
| **Database** | MongoDB (via Docker Volume) |
| **Containerization** | Docker & Docker Compose |
| **CI/CD Automation** | GitHub Actions |
| **Monitoring** | Docker Logs, MongoDB Snapshot |
| **Version Control** | Git + GitHub |

---

## 🧱 System Architecture  

Frontend (React Dashboard)
|
| REST API Calls
v
Backend (Node.js + Express)
|
| Mongoose ORM
v
MongoDB (Deployment Data Storage)

yaml
Copy code

All components are containerized via **Docker Compose**.

---

## 🧪 Live Demo Flow  

### ▶️ Step 1 — Run the project (locally or in viva)
```bash
cd docker
docker-compose up --build
✅ This starts:

Frontend: http://localhost:3000

Backend API: http://localhost:5000/api/deployments/all

MongoDB Database: localhost:27017

▶️ Step 2 — Check API Response
Visit:

bash
Copy code
http://localhost:5000/api/deployments/all
You’ll see deployment data like:

json
Copy code
[
  {
    "version": "1.0.1",
    "status": "success",
    "timestamp": "2025-11-12T21:01:40.649Z"
  }
]
▶️ Step 3 — Open the Dashboard
Visit:

arduino
Copy code
http://localhost:3000
You’ll see:

yaml
Copy code
RepliChain Dashboard  
Status: Running ✅  
Version: 1.0.0  
Deployment Logs: success  
🧠 How to Check MongoDB Data (Live)
If you want to show database contents in your viva 👇

bash
Copy code
docker exec -it replichain-mongo mongosh
use replichain
show collections
db.deployments.find().pretty()
Expected output:

json
Copy code
{
  "_id": "6914f5b4f66cb86d24c8cc67",
  "version": "1.0.1",
  "status": "success",
  "timestamp": "2025-11-12T21:01:40.649Z"
}
🐳 Docker Setup Summary
Containers Created:
Container Name	Description	Port
replichain-frontend	React Dashboard	3000
replichain-backend	Express API	5000
replichain-mongo	MongoDB Database	27017

Volume:
docker_mongo-data → stores MongoDB data persistently.

⚙️ GitHub Actions (CI/CD Workflow)
RepliChain includes a .github/workflows/deploy.yml file that automates:

Builds Docker images

Runs tests & linting

Deploys the stable version

Tags latest version as stable

This demonstrates Continuous Integration + Continuous Deployment automation.

💡 Use Cases
Industry	Use Case Example
DevOps	Demonstrating CI/CD pipelines with container orchestration
Software Teams	Testing automated version deployment systems
Education	Learning Docker + MongoDB integration
Project Demos	Showing real-time deployment & monitoring dashboard

🧰 Commands Summary
Action	Command
Start all containers	docker-compose up --build
Stop containers	docker-compose down
Check logs	docker ps / docker logs <container_name>
Enter MongoDB	docker exec -it replichain-mongo mongosh
Push to GitHub	git add . && git commit -m "update" && git push origin main

👨‍💻 Author
Abhishek Pandey
DevOps & Cloud Enthusiast ☁️ | Docker | MongoDB | CI/CD Automation
GitHub: @Abhishek005pandey
