¿Qué es un token?
r. una cadena de caracteres, que los sistemas de ia procesan/llm donde son evaluados y asociados a estructuras ya definiidas 
¿Qué es la temperatura?
r. El nivel de movimiento o permiso donde un llm puede evaluar un token para su procesamiento mas cercano a 1 es mas estricto
¿Por qué un contexto largo cuesta más dinero?
r. Dado que le llm tiene que procesar mayor cantidad de token, entonces en cada iteracion valida el contexto adquerido, entonces es n+1 cada vez que tiene que procesa cada solicitud 
¿Qué diferencia hay entre un modelo y un proveedor?
r.proveedor quien facilita el uso del modelo, entregando su reglas de costos y uso
¿Qué ventajas tiene abstraer el proveedor detrás de una interfaz?
r. Por que uno tiene la capacidad de ir rotando el proveedor por temas de costos, modelo, gastos, entre otros, y hace que sea transparente hacia el cliente