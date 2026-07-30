# King Tuner API Documentation

## Base URL
`http://localhost:5000/api`

## Endpoints

### Health Check
- **GET** `/health` - Check API status

### Version
- **GET** `/version` - Get API version

### Vehicles
- **GET** `/vehicles` - List all vehicles
- **POST** `/vehicles` - Create new vehicle

### Tuning Profiles
- **GET** `/profiles` - List all profiles
- **POST** `/profiles` - Create new profile
- **GET** `/profiles/:id` - Get profile details
- **PUT** `/profiles/:id` - Update profile
- **DELETE** `/profiles/:id` - Delete profile

### Diagnostics
- **POST** `/diagnostics/scan` - Start diagnostic scan

## WebSocket
Connect to `ws://localhost:5000` for real-time data streaming