<?php

return [
    'sign_in' => 'Se connecter',
    'go_to_login' => 'Aller à la connexion',
    'failed' => 'Aucun compte correspondant à ces identifiants n\'a été trouvé.',

    'forgot_password' => [
        'label' => 'Mot de passe oublié ?',
        'label_help' => 'Saisissez l\'adresse e-mail de votre compte pour recevoir les instructions de réinitialisation de votre mot de passe.',
        'button' => 'Récupérer le compte',
    ],

    'reset_password' => [
        'button' => 'Réinitialiser et se connecter',
    ],

    'two_factor' => [
        'label' => 'Code à 2 facteurs',
        'label_help' => 'Ce compte nécessite une deuxième étape d\'authentification pour continuer. Veuillez saisir le code généré par votre appareil pour finaliser la connexion.',
        'checkpoint_failed' => 'Le jeton d\'authentification à deux facteurs est invalide.',
        'recovery_token_invalid' => 'Le jeton de récupération fourni n\'est pas valide.',
    ],

    'throttle' => 'Trop de tentatives de connexion. Veuillez réessayer dans :seconds secondes.',
    'password_requirements' => 'Le mot de passe doit contenir au moins 8 caractères et être unique à ce site.',
    '2fa_must_be_enabled' => 'L\'administrateur exige que l\'authentification à deux facteurs soit activée sur votre compte pour utiliser le panneau.',
];
