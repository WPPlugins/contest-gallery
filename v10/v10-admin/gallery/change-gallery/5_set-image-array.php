<?php

// set image data, das ganze gesammelte
$jsonFile = $wp_upload_dir['basedir'].'/contest-gallery/gallery-id-'.$GalleryID.'/json/'.$GalleryID.'-images.json';
$fp = fopen($jsonFile, 'w');
fwrite($fp, json_encode($imageArray));
fclose($fp);