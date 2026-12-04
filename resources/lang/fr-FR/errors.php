<?php

return [
    '400' => [
        'title' => 'Requête incorrecte',
        'message' => 'Le serveur n\'a pas pu traiter la requête.',
    ],
    '401' => [
        'title' => 'Non autorisé',
        'message' => 'Vous devez vous connecter pour accéder à cette ressource.',
    ],
    '403' => [
        'title' => 'Accès interdit',
        'message' => 'Vous n\'avez pas la permission d\'accéder à cette ressource.',
    ],
    '404' => [
        'title' => 'Page introuvable',
        'message' => 'La page que vous recherchez n\'existe pas ou a été déplacée.',
    ],
    '419' => [
        'title' => 'Page expirée',
        'message' => 'Votre session a expiré. Actualisez la page et réessayez.',
    ],
    '429' => [
        'title' => 'Trop de requêtes',
        'message' => 'Vous avez effectué trop de requêtes. Réessayez dans quelques instants.',
    ],
    '500' => [
        'title' => 'Erreur serveur',
        'message' => 'Une erreur inattendue est survenue. Veuillez réessayer plus tard.',
    ],
    '503' => [
        'title' => 'Service indisponible',
        'message' => 'Le service est temporairement indisponible. Veuillez réessayer plus tard.',
    ],
    'back' => 'Retourner au panneau',
];
