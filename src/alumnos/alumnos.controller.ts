import { Controller, Get, Param, Post, Body, Put, Delete} from '@nestjs/common';

@Controller('alumnos')
export class AlumnosController {
    /*
    http://localhost:3000/Alumnos
    */

    //GET - EL LISTADO DE alumnos
    @Get()
    findAll(){
        return [
            {id:1, matricula:'2025670101', nombre:'Karla', ingenieria:'Inteligencia artificial'},
            {id:2, matricula:'2025670102', nombre:'Alheli', ingenieria:'Ingenieria química'},
            {id:3, matricula:'2025670103', nombre:'Guillermo', ingenieria:'Ingenieria en software'}
        ];
    }

    /*
    http://localhost:3000/Alumnos/1  
    */
    //Get por un solo alumno
    @Get(':id')
    findById(@Param('id') id:string){
        return { id }
    }
    
    //POST
    /*
    http://localhost:3000/Alumnos
    */
    @Post()
    create(@Body() alumnos:{}){
        return alumnos;
    }

    //PUT
    /*
    http://localhost:3000/Alumnos/1  
    */
    @Put(':id')
    update(@Param('id') id:string, @Body() updateAlumnos:{}){
        return updateAlumnos;
    }

    /*
    http://localhost:3000/Alumnos/1  
    */
    @Delete(':id')
    delete(@Param('id') id:string){
        return{id};
    }
}
