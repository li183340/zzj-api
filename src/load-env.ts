import { join } from 'path';
import { config } from 'dotenv';

const rootDir = join(__dirname, '..');

config({ path: join(rootDir, '.key') });
config({ path: join(rootDir, '.sql') });
config({ path: join(rootDir, '.file') });
config({ path: join(rootDir, '.redis') });
config({ path: join(rootDir, '.his') });
