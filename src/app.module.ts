import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CategoriaHerramientaModule } from './categoria-herramienta/categoria-herramienta.module.js';
import { AreaTrabajoModule } from './area-trabajo/area-trabajo.module.js';
import { RolesModule } from './roles/roles.module.js';
import { EstadoHerramientaModule } from './estado-herramienta/estado-herramienta.module.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { HerramientasModule } from './herramientas/herramientas.module.js';
import { PrestamosModule } from './prestamos/prestamos.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { VistaPrestamoEntity } from './prestamos/entities/vista-prestamo.entity.js';
import { Entrega } from './prestamos/entities/entrega.entity.js';
import { ReportsModule } from './reports/reports.module.js';
import { PrinterModule } from './printer/printer.module.js';

@Module({
  imports: [ConfigModule.forRoot({isGlobal: true}),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (ConfigService: ConfigService)=> ({
        type: 'mysql',
        host: ConfigService.get<string>('DB_HOST'),
        port: Number(ConfigService.get('DB_PORT')),
        username: ConfigService.get<string>('DB_USER'),
        password: ConfigService.get<string>('DB_PASSWORD'),
        database: ConfigService.get<string>('DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: false,
        extra: {allowPublicKeyRetrieval: true},
      })
  }),
    CategoriaHerramientaModule, AreaTrabajoModule, RolesModule, EstadoHerramientaModule, UsuariosModule, HerramientasModule, PrestamosModule, VistaPrestamoEntity, Entrega, ReportsModule, PrinterModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
