/*******************************************/
/*             JOURNEY.JS                  */
/*     Datos para USER JOURNEY MAP         */   
/*          [DIU] UX Toolkit v1.0 2019     */                        
/*          ver 1.1 26/Feb/2022            */
/*******************************************/
    
/****  README:       */
/****  v.1.1 Incluye nombre de tu grupo de prácticas (Grupo.ID), curso académico y enlace a github ***/
/****  Modifica los datos para los Journey Map (uno para cada Persona)  */
/****  Usa los 6 pasos y sigue las instrucciones */   
/****  Las imagenes para  'Photo', 'feelX', 'imaX' están en carpeta ./photos **/
/****  Si se usan nuevas imágenes se deben añadir a esa carpeta **/
/****  Los valores de rating están entre 1..5 **/
/****  recursos de imágenes:  https://www.vectorstock.com/royalty-free-vectors/vectors-by_zdeneksasek ***/




angular.module("angular", [])
	.controller("controller", ["$scope", function($scope) { 
		$scope.Grupo_ID ="DIU1.ABCDEF";
        $scope.Curso ="2021/22";
        $scope.Github_ID ="https://github.com/mgea/UX-DIU-Toolkit";
        
		$scope.JourneyIndex = 0;
        
        $scope.Journeys = [
			{		
                
                /*************************************/
                /**** PRIMER USER JOURNEY MAP  *******/
                /*** Cambiar datos             *******/
                /*************************************/
                
                Id: 0,
                Name: "Laura Martín",
                Photo: "woman.png",

                /*** PASO #1: INSPIRACION ***/
                goal1: "Quiere conseguir nuevos clientes y dar mayor visibilidad a su restaurante en Puerto Marina",
                touch1: "Restaurante y redes sociales",
                feel1: "3",
                con1: "Depende principalmente de clientes habituales y recomendaciones, por lo que le cuesta llegar a nuevos visitantes",
                ima1: "cartoon-planning.png",

                /*** PASO #2: DECISION ***/
                goal2: "Busca por Internet alguna plataforma donde pueda mostrar su restaurante y sus servicios",
                touch2: "Ordenador (buscador web)",
                feel2: "4",
                con2: "Encuentra diferentes páginas, pero ninguna reúne toda la información que necesita para dar visibilidad a su negocio",
                ima2: "cartoon-PCtyping.png",

                /*** PASO #3: ACTUA ***/
                goal3: "Descubre MARINA360 y decide consultar cómo puede incluir su establecimiento",
                touch3: "Ordenador (MARINA360)",
                feel3: "5",
                con3: "Le gusta la idea de reunir los negocios de Puerto Marina en una misma plataforma, aunque necesita familiarizarse con su funcionamiento",
                ima3: "cartoon-phone.png",

                /*** PASO #4: OBSERVA ***/
                goal4: "Consulta las fichas de establecimientos y comprueba qué información puede mostrar de su restaurante",
                touch4: "Web MARINA360",
                feel4: "4",
                con4: "Quiere que su ficha incluya información clara, fotografías, descripción y datos de contacto",
                ima4: "cartoon-PCtyping.png",

                /*** PASO #5: ANALIZA ***/
                goal5: "Valora cómo presentar su restaurante para que resulte atractivo a los visitantes",
                touch5: "Ordenador (ficha del establecimiento)",
                feel5: "3",
                con5: "Tiene dudas sobre qué información destacar y cómo conseguir que los clientes se interesen por su negocio",
                ima5: "cartoon-teamthinking.png",

                /*** PASO #6: CONCLUSION ***/
                goal6: "Consigue tener su restaurante visible en MARINA360 y espera recibir nuevos clientes",
                touch6: "Web MARINA360",
                feel6: "5",
                con6: "Está satisfecha con la visibilidad que ofrece la plataforma, aunque tendrá que mantener la información de su establecimiento actualizada",
                ima6: "cartoon-resting.png"
                
			},
			{	
                /*************************************/
                /**** SEGUNDO USER JOURNEY MAP *******/
                /***      Cambiar datos        *******/
                /*************************************/
                
				Id: 1,
                Name: "Daniel Ruiz",
                Photo: "man.png",

                /*** PASO #1: INSPIRACION ***/
                goal1: "Quiere organizar una visita a Puerto Marina y encontrar servicios relacionados con la navegación y la pesca",
                touch1: "Agenda y recomendaciones de amigos",
                feel1: "5",
                con1: "No sabe qué establecimientos ofrecen los servicios que necesita ni dónde encontrar toda esa información",
                ima1: "cartoon-going.png",

                /*** PASO #2: DECISION ***/
                goal2: "Decide buscar por Internet establecimientos y servicios disponibles en Puerto Marina",
                touch2: "Móvil (buscador web)",
                feel2: "4",
                con2: "Tiene que consultar diferentes páginas y redes sociales para encontrar información sobre cada negocio",
                ima2: "cartoon-phone.png",

                /*** PASO #3: ACTUA ***/
                goal3: "Encuentra MARINA360 y entra para consultar los servicios disponibles",
                touch3: "Móvil (web MARINA360)",
                feel3: "5",
                con3: "Le resulta interesante encontrar diferentes servicios en una misma plataforma, aunque todavía no conoce todas sus opciones",
                ima3: "cartoon-phone-sitting.png",

                /*** PASO #4: OBSERVA ***/
                goal4: "Explora las categorías y consulta las fichas de los establecimientos que le interesan",
                touch4: "Móvil (categorías y fichas)",
                feel4: "4",
                con4: "Necesita encontrar rápidamente los datos de contacto, características y precios de los servicios",
                ima4: "cartoon-phone-street.png",

                /*** PASO #5: ANALIZA ***/
                goal5: "Compara varias opciones y decide qué establecimiento se adapta mejor a sus necesidades",
                touch5: "Móvil (fichas de establecimientos)",
                feel5: "4",
                con5: "Algunos establecimientos pueden ofrecer información más completa que otros, lo que dificulta la comparación",
                ima5: "cartoon-teamthinking.png",

                /*** PASO #6: CONCLUSION ***/
                goal6: "Encuentra el establecimiento que buscaba y utiliza sus datos de contacto para solicitar información",
                touch6: "Móvil (MARINA360 y contacto)",
                feel6: "5",
                con6: "Consigue encontrar lo que necesitaba sin consultar tantas páginas diferentes, aunque la respuesta final depende del establecimiento",
                ima6: "cartoon-resting.png"
                
                
                
			}
		];
        
		$scope.model = $scope.Journeys[0];

	}])



