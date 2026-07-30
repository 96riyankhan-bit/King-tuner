# King Tuner API Documentation

## Base URL
`http://localhost:5000/api`

## Health & Info
- **GET** `/health` - API health check
- **GET** `/version` - Get API version

## Vehicles
- **GET** `/vehicles` - List all vehicles
- **POST** `/vehicles` - Create vehicle
- **GET** `/vehicles/:id` - Get vehicle details
- **PUT** `/vehicles/:id` - Update vehicle
- **DELETE** `/vehicles/:id` - Delete vehicle

## Tuning Profiles
- **GET** `/profiles` - List all profiles
- **POST** `/profiles` - Create profile
- **GET** `/profiles/:id` - Get profile details
- **PUT** `/profiles/:id` - Update profile
- **DELETE** `/profiles/:id` - Delete profile

## Diagnostics
- **POST** `/diagnostics/scan` - Start diagnostic scan
- **GET** `/diagnostics/:scanId` - Get scan results

## WebSocket
Connect to `ws://localhost:5000` for real-time data streaming