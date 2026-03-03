import { Controller, Get, Param, Post, Body, Put, Delete } from '@nestjs/common';

@Controller('usuarios')
export class UsuariosController {
    /*
    http://localhost:3000/usuarios
    http://127.0.0.1:3000/usuarios
    http://10.0.0.5:3000/usuarios
    */
    //GET - EL LISTADO DE USUARIOS
    @Get()
    findAll(){
        return [
            {id:1, nombre:'jose', email:'jose@outlook.es'},
            {id:2, nombre:'Irene', email:'irenea@outlook.es'}
        ];
    }

    /*
    http://localhost:3000/usuarios/1
    http://127.0.0.1:3000/usuarios/2
    http://10.0.0.5:3000/usuarios/3
    */
    //Get por un solo usuario
    @Get(':id')
    findById(@Param('id') id:string){
        return { id }
    }

    /*
    http://localhost:3000/usuarios
    http://127.0.0.1:3000/usuarios
    http://10.0.0.5:3000/usuarios
    */
    @Post()
    create(@Body() usuario:{}){
        return usuario;
    }

    /*
    http://localhost:3000/usuarios/1
    http://127.0.0.1:3000/usuarios/1
    http://10.0.0.5:3000/usuarios/1
    */
    @Put(':id')
    update(@Param('id') id:string, @Body() updateUsuario:{}){
        return updateUsuario;
    }

    /*
    http://localhost:3000/usuarios/1
    http://127.0.0.1:3000/usuarios/1
    http://10.0.0.5:3000/usuarios/1
    */
    @Delete(':id')
    delete(@Param('id') id:string){
        return{id};
    }

}





