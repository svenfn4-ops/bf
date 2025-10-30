import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';
import { Note } from '../types/index.d';

// Google Drive API configuration
const CLIENT_ID = 'YOUR_CLIENT_ID';
const CLIENT_SECRET = 'YOUR_CLIENT_SECRET';
const REDIRECT_URI = 'YOUR_REDIRECT_URI';
const SCOPES = ['https://www.googleapis.com/auth/drive.file'];

const oauth2Client = new OAuth2Client(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);

// Function to authenticate and get access token
export const authenticate = async () => {
    const authUrl = oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: SCOPES,
    });
    console.log('Authorize this app by visiting this url:', authUrl);
    // After user authorizes, get the code from the URL and exchange it for tokens
};

// Function to upload a note to Google Drive
export const uploadNoteToDrive = async (note: Note) => {
    const drive = google.drive({ version: 'v3', auth: oauth2Client });
    const fileMetadata = {
        name: `${note.title}.txt`,
        mimeType: 'text/plain',
    };
    const media = {
        mimeType: 'text/plain',
        body: note.content,
    };
    try {
        const response = await drive.files.create({
            resource: fileMetadata,
            media: media,
            fields: 'id',
        });
        console.log('File Id:', response.data.id);
    } catch (error) {
        console.error('Error uploading note:', error);
    }
};

// Function to list files in Google Drive
export const listFiles = async () => {
    const drive = google.drive({ version: 'v3', auth: oauth2Client });
    try {
        const response = await drive.files.list({
            pageSize: 10,
            fields: 'nextPageToken, files(id, name)',
        });
        const files = response.data.files;
        if (files.length) {
            console.log('Files:');
            files.map((file) => {
                console.log(`${file.name} (${file.id})`);
            });
        } else {
            console.log('No files found.');
        }
    } catch (error) {
        console.error('Error listing files:', error);
    }
};