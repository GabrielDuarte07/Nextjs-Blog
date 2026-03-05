# Blog

This is a blog project developed with Next.js, using TypeScript and Drizzle ORM for data management. The blog allows creating, editing, and deleting posts through an administrative interface, in addition to displaying public posts with Markdown support.

## Technologies Used

- **Next.js 16**: React framework for full-stack web applications.
- **React 19**: Library for building user interfaces.
- **TypeScript**: JavaScript superset with static typing.
- **Drizzle ORM**: ORM for TypeScript with LibSQL support.
- **LibSQL**: SQL database compatible with SQLite.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Biome**: Tool for linting and code formatting.
- **Zod**: Library for schema validation.
- **React Markdown**: For rendering Markdown content.
- **@uiw/react-md-editor**: Integrated Markdown editor.
- **bcryptjs**: For password hashing.
- **jose**: For JWT manipulation.
- **React Toastify**: For notifications.
- **Lucide React**: SVG icons.

## Prerequisites

- Node.js (version 18 or higher)
- pnpm (package manager)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd blog
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Configure the database (if necessary, adjust environment variables in the `.env` file).

4. Run database migrations:
   ```bash
   pnpm migrate
   ```

5. (Optional) Run the seed to populate the database with initial data:
   ```bash
   pnpm seed
   ```

## How to Run the Application

To run the application in development mode:

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`.

To build the application for production:

```bash
pnpm build
pnpm start
```

## Available Scripts

- `pnpm dev`: Starts the development server.
- `pnpm build`: Builds the application for production.
- `pnpm start`: Starts the production server.
- `pnpm lint`: Runs linting with Biome.
- `pnpm format`: Formats code with Biome.
- `pnpm migrate`: Runs database migrations.
- `pnpm seed`: Populates the database with seed data.

## Project Structure

- `src/app/`: Pages and layouts of the Next.js application.
- `src/components/`: Reusable React components.
- `src/actions/`: Server Actions for operations like login, posts, and upload.
- `src/db/`: Database configuration with Drizzle and seeds.
- `src/lib/`: Utilities and validations.
- `src/models/`: Data models.
- `src/repositories/`: Repositories for data access.
- `src/utils/`: Utility functions.

## Features

- **Administration**: Interface to manage posts (create, edit, delete).
- **Authentication**: Login/logout system for administrators.
- **Posts**: Display of posts with Markdown support, images, and dates.
- **Image Upload**: Functionality to upload images in posts.
- **Responsive**: Adaptive design for different devices.

## Contribution

Contributions are welcome! Feel free to open issues or pull requests.

## License

This project is under the MIT license.
