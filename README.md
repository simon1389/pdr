# PDR Task

## Setup Instructions
In order to start the application, please follow these steps:

1. Switch into the directory of the project "pdr-task"
2. Run `npm install` to install all necessary dependencies.
3. Run `nx run-many -t serve -p "api,frontend" --parallel` to start both the NestJS backend and the Angular frontend at once
4. Open your browser and navigate to `http://localhost:4200` to access the application.


## Notes
- The backend keeps the user-data in a Map in memory which is loaded on startup. Reading and writing user-data is done via this in-memory Map.
- Nevertheless the NestJS backend is asynchronously writing the current data to the local file in `apps/api/data/users.json` everytime a user is created. This task is done
with a simple local queue from the npm `queue` package. The process itself then also sets a lock-file to prevent concurrent writes to the file.
This should it make possible to run multiple instances of the backend in parallel without data loss.
Nevertheless, this is a simple implementation and for a production-ready application the queue should be replaced with queue management system like RabbitMQ, SQS or similar
which could then be accessed by multiple backend instances.
- Storing data in a local file is not recommended for production applications. A proper database should be used instead.
- It was assumed, that the user-data will be thousands of users, therefor always loading all users to the frontend is okay. For larger datasets the
table should not load all data at once, and the backend would need paginated endpoints.
