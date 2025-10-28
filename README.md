# User Management App

A responsive web application for managing user data with a clean, modern interface. This project demonstrates CRUD operations (Create, Read, Update) using vanilla JavaScript and a REST API.

## Overview

This application fetches and displays user information from a remote REST API, allowing users to view and edit user profiles through an intuitive card-based interface. The app features real-time data updates and a responsive design built with Bootstrap.

## Features

- **Dynamic User Display**: Fetches and displays user data in responsive card layout
- **User Editing**: Edit user information through a modal dialog with form validation
- **Real-time Updates**: Cards update immediately after successful data submission
- **Loading States**: Visual feedback with spinners during API calls
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Responsive Design**: Works seamlessly across desktop and mobile devices

## Project Structure

```
user-management-app/
├── index.html              # Main HTML file
├── style.css               # Custom CSS styles
├── js/
│   ├── script.js          # Main application logic
│   └── utils/
│       ├── fetchData.js   # GET request utility
│       ├── putData.js     # PUT request utility
│       └── formFactory.js # Dynamic form generation
└── README.md              # Project documentation
```

## Technical Details

### Main Components

**index.html:712**
- Bootstrap 5.3.8 integration for UI components
- Modal dialog for editing user information
- Responsive card grid layout for user display

**js/script.js:15**
- `loadData()` - Fetches user data from the API on page load
- `displayUsers()` - Renders user cards dynamically
- `addEventListeners()` - Attaches click handlers to edit buttons
- `getModalForm()` - Populates the modal form with selected user data
- `updateCard()` - Updates the UI after successful data modification
- `attachSubmitListener()` - Handles form submission and API updates

### Utility Modules

**js/utils/fetchData.js**
- Handles GET requests to retrieve user data
- Includes custom authentication header
- Error handling and response validation

**js/utils/putData.js**
- Handles PUT requests to update user information
- Constructs dynamic URLs with user IDs
- JSON data serialization

**js/utils/formFactory.js**
- Programmatically generates form elements
- Creates labels and inputs for user properties
- Supports pre-filling forms with existing data

### User Data Structure

Each user object contains:
- `id` - Unique identifier
- `name` - User's full name
- `email` - Email address
- `age` - User's age
- `gender` - Gender
- `avatar_url` - Profile picture URL

## API Integration

**Endpoint**: `https://easy-simple-users-rest-api.onrender.com/api/users`

**Authentication**: Custom header `my_key: "my_super_secret_phrase"`

**Operations**:
- GET `/api/users` - Fetch all users
- PUT `/api/users/:id` - Update specific user

## Getting Started

### Prerequisites

- Modern web browser with JavaScript enabled
- Internet connection for API access and Bootstrap CDN

### Installation

1. Clone or download this repository
2. Open `index.html` in a web browser
3. The application will automatically load user data

### Usage

1. **View Users**: User cards display automatically on page load
2. **Edit User**: Click the "Edit" button on any user card
3. **Modify Data**: Update the form fields in the modal
4. **Save Changes**: Click "Save changes" to submit updates
5. **View Results**: The card updates automatically upon successful save

## Styling

The application uses a combination of:
- **Bootstrap 5.3.8**: Core UI components and responsive grid
- **Custom CSS**: Card hover effects, animations, and layout adjustments
- **Responsive Design**: Clamp-based card widths for fluid layouts

### Key Style Features

- Card hover effects with shadow and color transitions
- Backdrop-filtered card titles for modern aesthetic
- Flexible gap-based grid spacing
- Mobile-first responsive breakpoints

## Error Handling

The application handles various error scenarios:
- Network failures during data fetching
- HTTP errors with status codes
- Form validation issues
- Missing form fields
- API update failures

All errors display user-friendly messages with technical details logged to the console.

## Security Note

The current implementation includes a hardcoded API key (`my_super_secret_phrase`) in client-side code. This is for educational purposes only. In production environments:
- Never expose API keys in client-side code
- Use server-side authentication
- Implement proper OAuth or JWT token-based authentication

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Modern mobile browsers

## Future Enhancements

Potential improvements:
- Add user creation functionality
- Implement user deletion with confirmation
- Add search and filter capabilities
- Implement pagination for large datasets
- Add form validation with visual feedback
- Include user avatars upload feature

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Bootstrap 5.3.8
- Fetch API
- REST API integration

## License

This project is for educational purposes as part of the EPITA Advanced Web Development course.

## Author

Created as part of EPITA S3 Advanced Web Development coursework.
