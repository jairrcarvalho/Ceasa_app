from django.shortcuts import render
from .services.api import obter_boletim
from .categorias import CATEGORIAS
# Create your views here.
def boletim(request):
    dados = obter_boletim()
    
    produtos = dados.get("produtos", []) if dados else []
    
    categorias = []
 
    for  nome, indices in CATEGORIAS.items():
        itens = []
        
        for indice in indices:
            if indice < len(produtos):
                itens.append(produtos[indice])
                
        categorias.append({
            "nome":nome,
            "produtos": itens,
        }) 
        
    contexto = {
         "data_boletim": dados.get("data_boletim") if dados else None,
         "categorias": categorias,
     }     
    
    return render(request, 'ceasa/boletim.html', contexto)

