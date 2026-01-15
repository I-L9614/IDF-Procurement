import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize'
import { ItemsModule } from './items/items.module';
import { Item } from './items/items.model';


@Module({
  imports: [SequelizeModule.forRoot({
    dialect: 'postgres',
    uri: 'postgresql://neondb_owner:npg_AfYb9LQ1ayZM@ep-winter-tooth-ahkrv2e4-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
    models:[Item],
    autoLoadModels: true,
    synchronize: true,
    
  }),ItemsModule
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
