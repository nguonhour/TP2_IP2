import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReceiptsModule } from './module/receipts/receipts.module';
import { NotificationsModule } from './module/notifications/notifications.module';
import { OrdersModule } from './module/orders/orders.module';
import { GraphqlModule } from './graphql/graphql.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { HttpAdapterHost } from '@nestjs/core';
import { join } from 'path';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      synchronize: true,
      logging: false,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      ...(process.env.GRAPHQL_STYLE === 'code-first'
        ? {
            autoSchemaFile: join(process.cwd(), 'src/graphql/schema.gql'),
          }
        : {
            typePaths: [join(process.cwd(), 'src/graphql/schema/*.graphql')],
          }),
      graphiql: true,
    }),
    GraphqlModule,
    ReceiptsModule,
    NotificationsModule,
    OrdersModule,
  ],
  controllers: [AppController],
  providers: [AppService, HttpAdapterHost],
})
export class AppModule {}
