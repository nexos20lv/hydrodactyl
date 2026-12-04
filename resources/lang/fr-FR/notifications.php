<?php

return [
    'server_installed' => [
        'subject' => 'Serveur installé',
        'greeting' => 'Bonjour :user.',
        'installed' => 'L\'installation de votre serveur est terminée et il est maintenant prêt à être utilisé.',
        'server_name' => 'Nom du serveur : :server',
        'action' => 'Se connecter et commencer',
    ],
    'added_to_server' => [
        'subject' => 'Ajouté à un serveur',
        'greeting' => 'Bonjour :user !',
        'added' => 'Vous avez été ajouté en tant que sous-utilisateur pour le serveur suivant, vous accordant certains contrôles sur celui-ci.',
        'server_name' => 'Nom du serveur : :server',
        'action' => 'Voir le serveur',
    ],
    'removed_from_server' => [
        'subject' => 'Retiré d\'un serveur',
        'greeting' => 'Bonjour :user.',
        'removed' => 'Vous avez été retiré des sous-utilisateurs pour le serveur suivant.',
        'server_name' => 'Nom du serveur : :server',
        'action' => 'Visiter le panneau',
    ],
    'send_password_reset' => [
        'subject' => 'Réinitialisation du mot de passe',
        'line' => 'Vous recevez cet e-mail car nous avons reçu une demande de réinitialisation de mot de passe pour votre compte.',
        'action' => 'Réinitialiser le mot de passe',
        'no_action' => 'Si vous n\'avez pas demandé de réinitialisation de mot de passe, aucune action supplémentaire n\'est requise.',
    ],
    'account_created' => [
        'subject' => 'Compte créé',
        'greeting' => 'Bonjour :user !',
        'created' => 'Vous recevez cet e-mail car un compte a été créé pour vous sur :app.',
        'username' => 'Nom d\'utilisateur : :username',
        'email' => 'E-mail : :email',
        'action' => 'Configurer votre compte',
    ],
    'mail_tested' => [
        'subject' => 'Message de test Hydrodactyl',
        'greeting' => 'Bonjour :user !',
        'line' => 'Ceci est un test du système de messagerie d\'Hydrodactyl. Tout est prêt !',
    ],
];
