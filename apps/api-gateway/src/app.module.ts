import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from '@app/auth';
import { InventoryModule } from '@app/inventory';
import { OrdersModule } from '@app/orders';
import { CrmModule } from '@app/crm';
import { DatabaseModule } from '@app/database';
import { PosModule } from '@app/pos';
import { KitchenModule } from '@app/kitchen';
import { HrModule } from '@app/hr';

@Module({
  imports: [
    AuthModule,
    InventoryModule,
    OrdersModule,
    CrmModule,
    DatabaseModule,
    PosModule,
    KitchenModule,
    HrModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
