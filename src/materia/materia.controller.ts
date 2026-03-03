import { Controller, Get, Param, Post, Body, Put, Delete } from '@nestjs/common';

@Controller('materia')
export class MateriaController {
    /*
    http://localhost:3000/materia
    */

    //GET - EL LISTADO DE MATERIAS
    @Get()
    findAll(){
        return [
            {id:1, nombre:'Linguistica computacional', creditos:'9'},
            {id:2, nombre:'Logica Modal', creditos:'9'},
            {id:3, nombre:'Filosofia de la mente', creditos:'5'}
        ];
    }

    /*
    http://localhost:3000/materia/1  
    */
    //Get por una sola materia
    @Get(':id')
    findById(@Param('id') id:string){
        return { id }
    }
    
    //POST
    /*
    http://localhost:3000/materia
    */
    @Post()
    create(@Body() materia:{}){
        return materia;
    }

    //PUT
    /*
    http://localhost:3000/materia/1  
    */
    @Put(':id')
    update(@Param('id') id:string, @Body() updateMateria:{}){
        return updateMateria;
    }

    /*
    http://localhost:3000/materia/1  
    */
    @Delete(':id')
    delete(@Param('id') id:string){
        return{id};
    }

}
