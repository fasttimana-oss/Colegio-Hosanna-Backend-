import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { PersonaService } from './persona.service';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';

@Controller('persona')
export class PersonaController {
  constructor(private  personaService: PersonaService) {}
    
   @Get(':id')
   getPersona(@Param('id',ParseIntPipe) id: number){
       return this.personaService.getPersona(id)



   }


   @Get()
   listPersona(){ 
       return this.personaService.listPersona()
   }

   
  @Delete(':id')
  deletePersona(@Param('id',ParseIntPipe) id: number){
      return this.personaService.deletePersona(id)
  }

 
  @Patch(':id')
  updatePersona(@Param('id',ParseIntPipe) id: number, @Body() persona: UpdatePersonaDto) {
      return this.personaService.updatePersona(id,persona)
  }



    @Post()
    createPersona(@Body() newPersona: CreatePersonaDto) {
        return this.personaService.createPersona(newPersona)
     }}
     

     

