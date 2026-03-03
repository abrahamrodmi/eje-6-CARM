import { Controller, Get, Param, Post, Body, Put, Delete } from '@nestjs/common';

@Controller('docentes')
export class DocentesController {
    /*
    http://localhost:3000/docentes
    */

    //GET - EL LISTADO DE docentes
    @Get()
    findAll(){
        return [
            {id:1, nombre:'Rene Descartes', Materia:'Geometria analítica'},
            {id:2, nombre:'Carl Schmitt', Materia:'Ciencias políticas'},
            {id:3, nombre:'John von Neumann', Materia:'Teoría de la computación'}
        ];
    }

    /*
    http://localhost:3000/docentes/1  
    */
    //Get para un solo docente
    @Get(':id')
    findById(@Param('id') id:string){
        return { id }
    }
    
    //POST
    /*
    http://localhost:3000/docentes
    */
    @Post()
    create(@Body() docente:{}){
        return docente;
    }

    //PUT
    /*
    http://localhost:3000/docentes/1  
    */
    @Put(':id')
    update(@Param('id') id:string, @Body() updateDocente:{}){
        return updateDocente;
    }

    /*
    http://localhost:3000/docentes/1  
    */
    @Delete(':id')
    delete(@Param('id') id:string){
        return{id};
    }
}
