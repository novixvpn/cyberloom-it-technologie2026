# Email Setup Instructions

To enable email functionality on the contact page, follow these steps:

## 1. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

## 2. Gmail Setup (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Use this password as `EMAIL_PASS`

## 3. Alternative Email Services

You can also use other email services by modifying the transporter configuration in `app/api/send-email/route.ts`:

### Outlook/Hotmail
```javascript
const transporter = nodemailer.createTransporter({
  service: 'hotmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
```

### Custom SMTP
```javascript
const transporter = nodemailer.createTransporter({
  host: 'your-smtp-host',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
```

## 4. Testing

After setting up the environment variables:

1. Start the development server: `npm run dev`
2. Navigate to `/contact`
3. Fill out and submit the contact form
4. Check your email for the contact form submission

## 5. Production Deployment

Make sure to set the environment variables in your production environment (Vercel, Netlify, etc.) with the same variable names.

## Troubleshooting

- **"Invalid login"**: Check your email and app password
- **"Connection timeout"**: Verify your SMTP settings
- **"Authentication failed"**: Ensure 2FA is enabled and you're using an app password
