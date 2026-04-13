# hackernews-async-ts

[Hacker News](https://news.ycombinator.com/) showcase using typescript && egg

## QuickStart

### Development

```bash
$ npm i
$ npm run dev
$ open http://localhost:7001/
```

Don't tsc compile at development mode, if you had run `tsc` then you need to `npm run clean` before `npm run dev`.

### Deploy

```bash
$ npm run tsc
$ npm start
```

### Npm Scripts

- Use `npm run lint` to check code style
- Use `npm test` to run unit test
- se `npm run clean` to clean compiled js at development mode once

### Requirement

- Node.js 8.x
- Typescript 2.8+

### 暂时关闭 OSS 服务（/config/plugin.ts 中修改）
oss: {
    enable: false,
    package: 'egg-oss'
}

### 启动 MongoDB 和 Redis 服务
- mongod --dbpath D:\data\db
- docker run -d --name lego-redis -p 6379:6379 redis:6 (首次)
- docker start lego-redis (后续)
