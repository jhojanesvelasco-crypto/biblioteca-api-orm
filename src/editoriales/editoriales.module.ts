import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Editorial } from './editorial.entity';
import { EditorialesController } from './editoriales.controller';
import { EditorialesService } from './editoriales.service';

@Module({
  imports: [TypeOrmModule.forFeature([Editorial])],
  controllers: [EditorialesController],
  providers: [EditorialesService],
  exports: [EditorialesService],
})
export class EditorialesModule {}
