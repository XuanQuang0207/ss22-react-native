# TodoList Backend API

Backend API cho ứng dụng TodoList được xây dựng bằng Java Spring Boot.

## Cấu trúc dự án

```
backend/
├── src/main/java/com/todolist/backend/
│   ├── entity/           # JPA Entities
│   ├── enums/            # Enums (TaskPriority, TaskStatus)
│   ├── dto/              # Data Transfer Objects
│   ├── repository/       # JPA Repositories
│   ├── service/          # Business Logic
│   ├── controller/       # REST Controllers
│   ├── exception/        # Exception Handling
│   └── BackendApplication.java
├── src/main/resources/
│   └── application.yml   # Configuration
└── pom.xml              # Maven Dependencies
```

## API Endpoints

### 1. Tạo task mới
- **POST** `/api/v1/tasks`
- **Request Body:**
```json
{
  "name": "Tên công việc",
  "priority": "HIGH|MEDIUM|LOW",
  "description": "Mô tả công việc (optional)"
}
```
- **Response:** HTTP 201 + Task object

### 2. Lấy danh sách tất cả tasks
- **GET** `/api/v1/tasks`
- **Response:** HTTP 200 + Array of Tasks

### 3. Lấy chi tiết task theo ID
- **GET** `/api/v1/tasks/{id}`
- **Response:** HTTP 200 + Task object hoặc HTTP 404

### 4. Cập nhật task
- **PUT** `/api/v1/tasks/{id}`
- **Request Body:** Tương tự POST
- **Response:** HTTP 200 + Updated Task object

### 5. Cập nhật chỉ trạng thái task
- **PATCH** `/api/v1/tasks/{id}/status`
- **Request Body:**
```json
{
  "status": "PENDING|COMPLETED"
}
```
- **Response:** HTTP 200 + Updated Task object

### 6. Xóa task
- **DELETE** `/api/v1/tasks/{id}`
- **Response:** HTTP 200 + Success message

## Cách chạy

1. **Cài đặt Java 17+**
2. **Cài đặt Maven**
3. **Chạy lệnh:**
```bash
cd backend
mvn spring-boot:run
```

4. **Truy cập:**
- API: `http://localhost:8080/api/v1/tasks`
- H2 Console: `http://localhost:8080/h2-console`
  - JDBC URL: `jdbc:h2:mem:testdb`
  - Username: `sa`
  - Password: `password`

## Database

Sử dụng H2 in-memory database cho development. Dữ liệu sẽ bị mất khi restart server.

## Validation

- `name`: Bắt buộc, tối đa 255 ký tự
- `priority`: Bắt buộc, phải là HIGH/MEDIUM/LOW
- `status`: Mặc định là PENDING
- `description`: Không bắt buộc

## CORS

API đã được cấu hình để cho phép CORS từ mobile app.

