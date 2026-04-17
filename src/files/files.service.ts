import { Injectable } from '@nestjs/common';
import { format } from 'date-fns';
import { path } from 'app-root-path';
import { ensureDir, writeFile } from 'fs-extra';

@Injectable()
export class FilesService {
  async saveFiles(
    files: Express.Multer.File[],
  ): Promise<{ url: string; name: string }[]> {
    const dateFolder = format(new Date(), 'yyyy-MM-dd');
    const uploadFolder = `${path}/uploads/${dateFolder}`;
    await ensureDir(uploadFolder);

    const res: { url: string; name: string }[] = [];

    for (const file of files) {
      const ext = file.originalname.substring(
        file.originalname.lastIndexOf('.'),
      );
      const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
      await writeFile(`${uploadFolder}/${uniqueName}`, file.buffer);

      res.push({
        url: `${dateFolder}/${uniqueName}`,
        name: uniqueName,
      });
    }
    return res;
  }
}
