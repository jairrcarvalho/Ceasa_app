import requests


API_URL = "http://140.238.183.96:8000/api/v1/boletim"


def obter_boletim():
    try:
        resposta = requests.get(API_URL, timeout= 10)
        
        resposta.raise_for_status()
        
        return resposta.json()
    
    except requests.RequestException as erro:
        print(f'Erro ao consultar api Ceasa: {erro}')
        return None