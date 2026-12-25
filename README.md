# Cambridge Accreditation System

## Project Overview

Cambridge Accreditation System is a web-based application designed to manage training centers, trainers, students, training courses, and certificates.

The system provides separate dashboards for different user roles, making it easier to manage training operations, monitor performance, and organize training-related information.

## Main Features

### Admin Dashboard
- Manage trainers.
- Manage training centers.
- Manage certificates.
- Configure the points system.
- View trainer rankings based on accumulated points.

### Training Center Dashboard
- View training center information.
- Manage students.
- Manage training courses.
- View associated trainers.
- Manage and track certificates.

### Trainer Dashboard
- View personal information and specialization.
- View assigned courses.
- Track students enrolled in assigned courses.
- View certificates related to assigned courses.
- Monitor total training hours and accumulated points.

## Points System

The system includes a dynamic points system to evaluate trainer performance based on certificates and training hours.

**Total Points = (Certificate Count × Certificate Weight) + (Training Hours × Training Hour Weight)**

Administrators can configure the certificate weight and training hour weight through the dashboard.

## Authentication and Authorization

The system supports three user roles:

- **Admin**
- **Training Center**
- **Trainer**

Each user is redirected to the appropriate dashboard based on their role. Protected pages are managed using Angular Route Guards.

## Technologies Used

- Angular 21
- TypeScript
- HTML5
- CSS3
- Angular Router
- Angular Reactive Forms
- Angular Signals
- Git and GitHub

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/mosamohamad123a-cpu/Cambridge-Accreditation-System-front-end-project.git
```

### 2. Navigate to the Project Directory

```bash
cd Cambridge-Accreditation-System-front-end-project
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
ng serve
```

### 5. Open the Application

Navigate to:

```text
http://localhost:4200/
```

The application will automatically reload whenever source files are modified.

## Important Note

This project currently uses mock data and demo accounts for development and demonstration purposes. The authentication system is a prototype and is not connected to a production backend.

## Project Goal

The goal of this project is to develop an integrated platform for managing training and accreditation processes, improving the organization of training centers, monitoring trainer and student performance, and simplifying certificate management.