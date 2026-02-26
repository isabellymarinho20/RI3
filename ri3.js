class TelefoneCelular{
    constructor(ddd, numero){
        this._ddd = ddd
        this._numero = numero
    }


    get ddd(){
        return this._ddd
    }
    set ddd(ddd){
        this._ddd=ddd
    }
   
    get numero(){
        return this._numero
    }
    set numero(numero){
        this._numero=numero
    }
}


class Endereco{
    constructor(rua, numeroE,cidade, estado){
        this._rua=rua
        this._numeroE=numeroE
        this._cidade=cidade
        this._estado=estado
    }


    get rua(){
        return this._rua
    }
    set rua(rua){
        this._rua=rua
    }


    get numeroE(){
        return this._numeroE
    }
    set numeroE(numeroE){
        this._numeroE=numeroE
    }


    get cidade(){
        return this._cidade
    }
    set cidade(cidade){
        this._cidade=cidade
    }


    get estado(){
        return this._estado
    }
    set estado(estado){
        this._estado=estado
    }
    
    get ruaMaiuscula(){
        return this._rua.toUpperCase()
    }
    get ruaMinuscula(){
        return this._rua.toLowerCase()
    }


     get cidadeMaiuscula(){
        return this._cidade.toUpperCase()
    }
    get cidadeMinuscula(){
        return this._cidade.toLowerCase()
    }
    
     get estadoMaiuscula(){
        return this._estado.toUpperCase()
    }
    get estadoMinuscula(){
        return this._estado.toLowerCase()
    }

}


class Cliente{
    #cpf
    constructor(nome,cpf,endereco){
        this._nome=nome
        this._telefones= new Set()
        this.#cpf=cpf
        this._endereco=endereco
    }


    get nome(){
        return this._nome
    }


    set nome(nome){
        this._nome=nome
    }


     get cpf(){
        return this.#cpf
    }

    
    
    get endereco(){
        return this._endereco
    }


    set endereco(endereco){
        this._endereco=endereco
    }

    get nomeMaiuscula(){
        return this._nome.toUpperCase()
    }
    get nomeMinuscula(){
        return this._nome.toLowerCase()
    }
    
}

class Empresa{
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj){
        this._razaoSocial = razaoSocial
        this._nomeFantasia = nomeFantasia
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
      }
      
      
      get razaoSocial(){
          return this._razaoSocial
      }
      get razaoSocialMaiuscula(){
          return this._razaoSocial.toUpperCase()
      }
      
      get razaoSocialMinuscula(){
          return this._razaoSocial.toLowerCase()
      }
      
      set razaoSocial(razaoSocial){
          this._razaoSocial = razaoSocial
      }
      
      
       get nomeFantasia(){
          return this._nomeFantasia
      }
      get nomeFantasiaMaiuscula(){
          return this._nomeFantasia.toUpperCase()
      }
      
      get raznomeFantasiaMinuscula(){
          return this._nomeFantasia.toLowerCase()
      }
      
      set nomeFantasia(nomeFantasia){
          this._nomeFantasia = nomeFantasia
      }
      
      get cnpj(){
          return this.#cnpj
      }
      
      detalhe(){
       let detalhe = `Razão Social: ${this.razaoSocial}\nNome Fantasia: ${this.nomeFantasia}\n`;
        detalhe += "--------------- \n";
        
        this.clientes.forEach(cliente => {
            detalhe += `Nome: ${cliente.nome}\n`;
            // CORREÇÃO: Acessando corretamente as propriedades do endereço
            detalhe += `Estado: ${cliente.endereco.estado} Cidade: ${cliente.endereco.cidade} Rua: ${cliente.endereco.rua} Número: ${cliente.endereco.numeroE} \n`;
            
            cliente._telefones.forEach(telefone => {
                detalhe += `ddd: ${telefone.ddd} numero: ${telefone.numero} \n`;
            });
            detalhe += "--------------- \n";
        });
        return detalhe;
    }
}
      
    
    
    let endereco = new Endereco('Alegria', '154', 'SJC', 'SP')
    
    let empresa = new Empresa("Maqui LTDA", "FRAN", "11111111111", endereco)
    
    empresa.telefones.add(new TelefoneCelular('12', '4536786876'))
    
     empresa.telefones.add(new TelefoneCelular('16', '947642734')) 
     
     let endereco1 = new Endereco('felicidade', '777', 'SJC', 'SP')
     let endereco2 = new Endereco('humor', '888', 'SJC', 'SP')
     
     let endereco3 = new Endereco('inveja', '333', 'SJC', 'SP')
     
     let endereco4 = new Endereco('raiva', '666', 'SJC', 'SP')
     
     let endereco5 = new Endereco('medo', '111', 'SJC', 'SP')
     
     
     let cliente1 = new Cliente('Isabelly', '40401877632', endereco1)
     cliente1._telefones.add(new TelefoneCelular('17', '947642738'))
     cliente1._telefones.add(new TelefoneCelular('18', '947642739'))
     
     let cliente2 = new Cliente('Leticia', '49857377632', endereco2)
     cliente2._telefones.add(new TelefoneCelular('10', '947642938'))
     cliente2._telefones.add(new TelefoneCelular('+1', '9476424539'))
     
     let cliente3 = new Cliente('rosita', '09743421632', endereco3)
     cliente3._telefones.add(new TelefoneCelular('13', '9476073938'))
     cliente3._telefones.add(new TelefoneCelular('15', '947642793739'))
     
     let cliente4 = new Cliente('walmir', '04367277632', endereco4)
     cliente4._telefones.add(new TelefoneCelular('45', '947642983218'))
     cliente4._telefones.add(new TelefoneCelular('34', '94786573739'))
     
     let cliente5 = new Cliente('fernando', '38762347632', endereco5)
     cliente5._telefones.add(new TelefoneCelular('+1', '94769732738'))
     cliente5._telefones.add(new TelefoneCelular('+2', '947823739'))
     
     
    empresa.clientes.add(cliente1)
    empresa.clientes.add(cliente2)
    empresa.clientes.add(cliente3)
    empresa.clientes.add(cliente4)
    empresa.clientes.add(cliente5)
    
    console.log(empresa.detalhe())
     
     





