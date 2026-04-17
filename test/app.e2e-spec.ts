import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import * as fs from 'fs-extra';
import * as path from 'path';

describe('Product Create E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should create product with image', async () => {
    const imageResponse = await fetch('https://picsum.photos/200/300');
    const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());

    const tempPath = path.join(__dirname, 'test.jpg');
    await fs.writeFile(tempPath, imageBuffer);

    const response = await request(app.getHttpServer())
      .post('/products/create')
      .field('name', 'Test')
      .field('price', '100')
      .field('color', 'Red')
      .field('size', 'M')
      .attach('images', tempPath);

    expect(response.status).toBe(201);
    expect(response.body.images).toHaveLength(1);

    const productId = response.body._id;
    console.log('Created product ID:', productId);
    console.log('Created product:', response.body);

    // Отримуємо продукт за ID
    const getResponse = await request(app.getHttpServer())
      .get(`/products/${productId}`)
      .expect(200);

    console.log('Fetched product by ID:', getResponse.body);
    console.log('Product images:', getResponse.body.images);

    expect(getResponse.body._id).toBe(productId);
    expect(getResponse.body.name).toBe('Test');
    expect(getResponse.body.price).toBe('100');

    await fs.remove(tempPath);
  });
});
