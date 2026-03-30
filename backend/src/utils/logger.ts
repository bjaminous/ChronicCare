import fs from 'fs';
import path from 'path';

const LOG_DIR = path.join(__dirname, '../../logs');
const LOG_FILE = path.join(LOG_DIR, 'app.log');

// Ensure log directory exists
if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
}

export enum LogLevel {
    INFO = 'INFO',
    WARN = 'WARN',
    ERROR = 'ERROR',
}

class Logger {
    private formatMessage(level: LogLevel, message: string, meta?: any): string {
        const timestamp = new Date().toISOString();
        let metaStr = '';
        if (meta) {
            if (meta instanceof Error) {
                metaStr = ` | ${JSON.stringify({
                    ...meta,
                    message: meta.message,
                    stack: meta.stack
                })}`;
            } else {
                metaStr = ` | ${JSON.stringify(meta)}`;
            }
        }
        return `[${timestamp}] [${level}] ${message}${metaStr}\n`;
    }

    private writeToFile(message: string): void {
        fs.appendFile(LOG_FILE, message, (err) => {
            if (err) {
                console.error('Failed to write to log file:', err);
            }
        });
    }

    info(message: string, meta?: any): void {
        const formattedMessage = this.formatMessage(LogLevel.INFO, message, meta);
        console.log(formattedMessage.trim());
        this.writeToFile(formattedMessage);
    }

    warn(message: string, meta?: any): void {
        const formattedMessage = this.formatMessage(LogLevel.WARN, message, meta);
        console.warn(formattedMessage.trim());
        this.writeToFile(formattedMessage);
    }

    error(message: string, meta?: any): void {
        const formattedMessage = this.formatMessage(LogLevel.ERROR, message, meta);
        console.error(formattedMessage.trim());
        this.writeToFile(formattedMessage);
    }
}

export default new Logger();
