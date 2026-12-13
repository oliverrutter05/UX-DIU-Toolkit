/*******************************************/
/*             PERSONA.JS                  */
/*     Datos para PERSONA TEMPLATE         */   
/*          [DIU] UX Toolkit v1.0 2019     */                        
/*          ver 1.2 26/Feb/2022            */
/*******************************************/
    
/****  README:       */
/****  Modifica los datos para las Personas      */
/****  v.1.1 Incluye nombre de tu grupo de prácticas (Grupo.ID), curso académico y enlace a github ***/
/****  Las imagenes para  'Photo'  están en carpeta ./photos **/
/****  Si se usan nuevas imágenes se deben añadir a esa carpeta **/
/****  Los valores de rating están entre 1..5 **/
/****  recursos de imágenes:  https://www.vectorstock.com/royalty-free-vectors/vectors-by_zdeneksasek ***/



angular.module("angular", [])
	.controller("controller", ["$scope", function($scope) { 
        $scope.Grupo_ID ="DIU1.ABCDEF";
        $scope.Curso ="2021/22";
        $scope.Github_ID ="https://github.com/mgea/UX-DIU-Toolkit";
        
		$scope.PersonaIndex = 0;
		$scope.Personas = [
			{		
                
                
                /*************************************/
                /**** PRIMERA PERSONA          *******/
                /*** Cambiar datos             *******/
                /*************************************/
                
                
				Id: 0,
				Name: "Laura Martín",
				Photo: "woman.png",
				Quote: "Un negocio funciona mejor cuando la información está bien organizada.",
				Age: 42,
				Occupation: "Propietaria de un restaurante en Puerto Marina",
				Family: "Casada y con un hijo",
				Location: "Benalmádena (Málaga)",
				Character: "Responsable, organizada, trabajadora y resolutiva",
				PersonalityTraits: [
					{ Name: "Introvertido/reservado Vs Extrovertido/activo", Value: 3 },
					{ Name: "Realista/práctico Vs Intuición/imaginativo", Value: 5 },
					{ Name: "Racional/analítico Vs Emocional/impulsivo", Value: 4 },
					{ Name: "Flemático/apático Vs Colérico/visceral", Value: 3 }
				], 

				Goals: [
					"Dar mayor visibilidad a su restaurante en Internet",
					"Mantener actualizada la información de su establecimiento",
					"Recibir y gestionar las solicitudes de los clientes de forma sencilla"
				],

				Frustrations: [
					"Pierde tiempo atendiendo consultas repetitivas por teléfono",
					"Le cuesta mantener actualizada la información en diferentes plataformas",
					"No dispone de una herramienta sencilla para organizar las solicitudes de los clientes"
				],

				Bio: "Laura tiene 42 años y es propietaria de un restaurante situado en Puerto Marina, Benalmádena. Lleva más de diez años trabajando en el sector de la hostelería y conoce bien las necesidades de los visitantes de la zona. Se encarga tanto de la organización del negocio como de atender a sus clientes. Utiliza Internet y las redes sociales para dar visibilidad a su restaurante, pero le gustaría disponer de una plataforma donde pudiera mantener toda la información de su establecimiento organizada y recibir solicitudes de posibles clientes. Aunque utiliza habitualmente la tecnología, busca herramientas sencillas que no le hagan perder demasiado tiempo.",
				Tech: [
					{ Name: "TIC/Internet", Value: 4 },
					{ Name: "Movil", Value: 5 },
					{ Name: "RRSS", Value: 4 },
					{ Name: "Software", Value: 3 }
					
				], 
                Contextos: "Laura necesita una plataforma donde pueda consultar y mantener actualizada la ficha de su restaurante, mostrar sus servicios y gestionar las solicitudes que recibe de los clientes sin depender constantemente de llamadas y mensajes.",  
				PreferredChannels: [
					{ Name: "Publicidad Tradicional", Value: 2 },
					{ Name: "Online & Social Media", Value: 5 },
					{ Name: "Recomendaciones & sugerencias", Value: 4 },
					{ Name: "Persona confianza (amigos, boca a boca)", Value: 4 }
				]
			},
			{	
                
                /*************************************/
                /**** SEGUNDA PERSONA          *******/
                /*** Cambiar datos             *******/
                /*************************************/
                
                
				Id: 1,
				Name: "Daniel Ruiz",
				Photo: "man.png",
				Quote: "Quiero encontrar todo lo que necesito sin tener que buscar en diez sitios diferentes.",
				Age: 35,
				Occupation: "Administrativo y aficionado a la navegación y la pesca",
				Family: "Soltero",
				Location: "Málaga (Málaga)",
				Character: "Práctico, curioso, independiente y organizado",
				PersonalityTraits: [
					{ Name: "Introvertido/reservado Vs  Extrov/activo ", Value: 4 },
					{ Name: "Realista/práctico  Vs    Intuición/imaginativo", Value: 5 },
					{ Name: "Racional/analitico  Vs   Emocional/impulsivo", Value: 5 },
					{ Name: "Flemático/apático  Vs   Colérico/visceral", Value: 2 }
				], 
				Goals: [
					"Encontrar fácilmente los servicios disponibles en Puerto Marina", 
					"Comparar establecimientos, precios y características antes de decidir",
					"Enviar solicitudes de información sin tener que realizar llamadas"],

				Frustrations: [
					"Tiene que consultar diferentes páginas para encontrar información", 
					"Algunas webs tienen información desactualizada o poco clara", 
					"Le resulta complicado comparar diferentes servicios desde un mismo sitio"],

				Bio: "Daniel tiene 35 años y vive en Málaga. Trabaja como administrativo y en su tiempo libre disfruta de la navegación y la pesca. Suele visitar Puerto Marina para disfrutar de sus restaurantes, buscar tiendas especializadas y consultar servicios relacionados con las embarcaciones. Está acostumbrado a utilizar Internet y el móvil para organizar sus actividades. Sin embargo, considera que encontrar información de los diferentes establecimientos y servicios puede resultar complicado, ya que tiene que consultar varias páginas. Por eso busca una plataforma que reúna toda esa información y le permita contactar con las empresas de forma sencilla.",
				Tech: [
					{ Name: "TIC/Internet", Value: 5 },
					{ Name: "Mobile", Value: 5 },
					{ Name: "RRSS", Value: 4 },
					{ Name: "Software", Value: 4 }
					
				], 
                Contextos: "Daniel necesita una plataforma que reúna los servicios de Puerto Marina. Quiere consultar fichas de establecimientos, conocer sus características, comparar alternativas y enviar solicitudes de información sin tener que visitar diferentes páginas web.",
				PreferredChannels: [
					{ Name: "Publicidad Tradicional (Ads)", Value: 5 },
					{ Name: "Online & Social Media", Value: 5 },
					{ Name: "Recomendaciones & sugerencias", Value: 4 },
					{ Name: "Persona confianza (amigos, boca a boca)", Value: 3 }
				]
			}
		];
		$scope.model = $scope.Personas[0];

	}])