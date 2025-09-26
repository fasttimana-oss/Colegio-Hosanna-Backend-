import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from './guards/auth.guard';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  

 @Post('registrar')
registrar(@Body() registerDto: RegisterDto) {
  return this.authService.registrar(registerDto);
}


  @Post('login')
  login(
    @Body() logindto:LoginDto
  ){
    return this.authService.login(logindto);
  }

  @Get("Perfil")
  @UseGuards(AuthGuard)
  perfil(
    @Request()
    req
  )
  {

    return  req.persona

  }


}
