<?php

/**
 * Contains all of the translation strings for different activity log
 * events. These should be keyed by the value in front of the colon (:)
 * in the event name. If there is no colon present, they should live at
 * the top level.
 */
return [
    'auth' => [
        'fail' => 'Échec de connexion',
        'success' => 'Connexion réussie',
        'password-reset' => 'Mot de passe réinitialisé',
        'reset-password' => 'Réinitialisation du mot de passe demandée',
        'checkpoint' => 'Authentification à deux facteurs demandée',
        'recovery-token' => 'Jeton de récupération à deux facteurs utilisé',
        'token' => 'Défi d\'authentification à deux facteurs validé',
        'ip-blocked' => 'Requête bloquée depuis une adresse IP non listée pour :identifier',
        'sftp' => [
            'fail' => 'Échec de connexion SFTP',
        ],
    ],
    'backup' => [
        'bulk_delete' => ':backup_count sauvegardes supprimées',
        'create' => 'Sauvegarde :backup_name créée',
        'delete' => 'Sauvegarde :backup_name supprimée',
        'delete_all' => 'Toutes les :backup_count sauvegardes supprimées',
        'download' => 'Sauvegarde :backup_name téléchargée',
        'lock' => 'Verrouillage basculé pour la sauvegarde :backup_name',
        'rename' => 'Sauvegarde :old_name renommée en :new_name',
        'restore' => 'Sauvegarde :backup_name restaurée',
    ],
    'event' => [
        'password-reset' => 'Réinitialisation de mot de passe demandée',
    ],
    'job' => [
        'cancel' => 'Tâche :job_id annulée',
        'create' => 'Tâche :job_type créée (:job_id)',
    ],
    'setup' => [
        'admin-created' => 'Premier compte administrateur créé via l\'assistant de configuration',
    ],
    'user' => [
        'account' => [
            'email-changed' => 'Adresse e-mail modifiée de :old à :new',
            'password-changed' => 'Mot de passe modifié',
        ],
        'api-key' => [
            'create' => 'Nouvelle clé API :identifier créée',
            'delete' => 'Clé API :identifier supprimée',
        ],
        'ssh-key' => [
            'create' => 'Clé SSH :fingerprint ajoutée au compte',
            'delete' => 'Clé SSH :fingerprint supprimée du compte',
        ],
        'two-factor' => [
            'create' => 'Authentification à deux facteurs activée',
            'delete' => 'Authentification à deux facteurs désactivée',
        ],
    ],
    'server' => [
        'reinstall' => 'Serveur réinstallé',
        'console' => [
            'command' => 'Commande :command exécutée sur le serveur',
        ],
        'power' => [
            'start' => 'Serveur démarré',
            'stop' => 'Serveur arrêté',
            'restart' => 'Serveur redémarré',
            'kill' => 'Processus du serveur tué',
        ],
        'backup' => [
            'download' => 'Sauvegarde :name téléchargée',
            'delete' => 'Sauvegarde :name supprimée',
            'restore' => 'Sauvegarde :name restaurée (fichiers supprimés : :truncate)',
            'restore-complete' => 'Restauration de la sauvegarde :name terminée',
            'restore-failed' => 'Échec de la restauration de la sauvegarde :name',
            'start' => 'Nouvelle sauvegarde :name démarrée',
            'complete' => 'Sauvegarde :name marquée comme terminée',
            'fail' => 'Sauvegarde :name marquée comme échouée',
            'lock' => 'Sauvegarde :name verrouillée',
            'unlock' => 'Sauvegarde :name déverrouillée',
            'delete_all' => 'Toutes les :count sauvegardes supprimées',
            'bulk_delete' => ':count sauvegardes supprimées',
            'software-change' => 'Sauvegarde de changement de logiciel :backup_name créée',
        ],
        'database' => [
            'create' => 'Nouvelle base de données :name créée',
            'rotate-password' => 'Mot de passe renouvelé pour la base de données :name',
            'delete' => 'Base de données :name supprimée',
        ],
        'file' => [
            'compress_one' => ':directory:file compressé',
            'compress_other' => ':count fichiers compressés dans :directory',
            'read' => 'Contenu de :file consulté',
            'copy' => 'Copie de :file créée',
            'create-directory' => 'Dossier :directory:name créé',
            'decompress' => ':files décompressé(s) dans :directory',
            'delete_one' => ':directory:files.0 supprimé',
            'delete_other' => ':count fichiers supprimés dans :directory',
            'download' => ':file téléchargé',
            'pull' => 'Fichier distant téléchargé depuis :url vers :directory',
            'rename_one' => ':directory:files.0.from renommé en :directory:files.0.to',
            'rename_other' => ':count fichiers renommés dans :directory',
            'write' => 'Nouveau contenu écrit dans :file',
            'upload' => 'Téléversement de fichier démarré',
            'uploaded' => ':directory:file téléversé',
            'compress' => ':count fichiers compressés dans :directory',
            'delete' => ':count fichiers supprimés dans :directory',
            'delete-trash' => ':count fichiers supprimés définitivement de la corbeille',
            'rename' => ':count fichiers renommés dans :directory',
            'restore-trash' => ':count fichiers restaurés depuis la corbeille',
            'trash' => ':count fichiers déplacés dans la corbeille',
        ],
        'mod' => [
            'install' => 'Mod installé',
        ],
        'modrinth' => [
            'install' => 'Mod :project (:version) installé',
            'install-modpack' => 'Modpack :project_title (:version) installé',
            'uninstall' => 'Mod :project désinstallé',
            'update' => 'Mod :project mis à jour vers :version',
            'update-all' => ':count mods mis à jour',
        ],
        'sftp' => [
            'denied' => 'Accès SFTP bloqué en raison des permissions',
            'create' => ':count fichiers créés via SFTP',
            'create-directory' => ':count dossiers créés via SFTP',
            'delete' => ':count fichiers supprimés via SFTP',
            'rename' => ':count fichiers renommés ou déplacés via SFTP',
            'write' => ':count fichiers modifiés via SFTP',
            'create_one' => ':files.0 créé',
            'create_other' => ':count nouveaux fichiers créés',
            'write_one' => 'Contenu de :files.0 modifié',
            'write_other' => 'Contenu de :count fichiers modifié',
            'delete_one' => ':files.0 supprimé',
            'delete_other' => ':count fichiers supprimés',
            'create-directory_one' => 'Dossier :files.0 créé',
            'create-directory_other' => ':count dossiers créés',
            'rename_one' => ':files.0.from renommé en :files.0.to',
            'rename_other' => ':count fichiers renommés ou déplacés',
        ],
        'allocation' => [
            'create' => 'Allocation :allocation ajoutée au serveur',
            'notes' => 'Notes pour :allocation mises à jour de :old à :new',
            'primary' => ':allocation défini comme allocation principale du serveur',
            'delete' => 'Allocation :allocation supprimée',
        ],
        'schedule' => [
            'create' => 'Planification :name créée',
            'update' => 'Planification :name mise à jour',
            'execute' => 'Planification :name exécutée manuellement',
            'delete' => 'Planification :name supprimée',
        ],
        'task' => [
            'create' => 'Nouvelle tâche :action créée pour la planification :name',
            'update' => 'Tâche :action mise à jour pour la planification :name',
            'delete' => 'Tâche supprimée pour la planification :name',
        ],
        'settings' => [
            'rename' => 'Serveur renommé de :old à :new',
            'description' => 'Description du serveur modifiée de :old à :new',
            'egg' => 'Egg du serveur modifié de :original_egg_id à :new_egg_id',
            'egg-preview' => 'Aperçu d\'un changement d\'Egg vers :preview_egg_id',
        ],
        'software' => [
            'change-queued' => 'Changement de logiciel mis en file d\'attente de l\'Egg :from_egg vers :to_egg',
            'change-started' => 'Changement de logiciel démarré de l\'Egg :from_egg vers :to_egg',
            'changed' => 'Changement de logiciel terminé',
            'change-failed' => 'Échec du changement de logiciel : :error',
        ],
        'startup' => [
            'edit' => 'Variable :variable modifiée de :old à :new',
            'image' => 'Image Docker du serveur mise à jour de :old à :new',
            'command' => 'Commande de démarrage modifiée de :old à :new',
            'image-reverted' => 'Image Docker restaurée de :old à :new',
        ],
        'subuser' => [
            'create' => ':email ajouté en tant que sous-utilisateur',
            'update' => 'Permissions de sous-utilisateur mises à jour pour :email',
            'delete' => ':email retiré des sous-utilisateurs',
        ],
        'files' => [
            'software-change-wipe' => ':files_deleted fichiers supprimés pour le changement de logiciel',
        ],
        'subdomain' => [
            'deleted-egg-change' => 'Sous-domaine :subdomain supprimé car incompatible avec le nouvel Egg',
        ],
    ],
];
