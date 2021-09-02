<?php

echo <<<HEREDOC
<div class='cg_view_container'>
HEREDOC;

echo <<<HEREDOC
<div class='cg_view_options_rows_container'>
         <p class='cg_view_options_rows_container_title'>Translations here will replace language files translations.</p>
</div>
HEREDOC;

$cgShortcodeCopy = '<span class="td_gallery_info_shortcode_edit cg_shortcode_copy cg_shortcode_copy_gallery cg_tooltip td_gallery_translation_edit"></span>';

include(__DIR__.'/translations-options/translations-gallery-upload.php');
include(__DIR__.'/translations-options/translations-gallery.php');
include(__DIR__.'/translations-options/translations-user-gallery.php');
include(__DIR__.'/translations-options/translations-comment.php');
include(__DIR__.'/translations-options/translations-upload-registry.php');
include(__DIR__.'/translations-options/translations-registry.php');
include(__DIR__.'/translations-options/translations-login.php');

echo <<<HEREDOC
</div>
HEREDOC;


