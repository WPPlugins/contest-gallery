<?php

$idToCopy = $_GET['cg_copy'];
$galleryToCopy = $wpdb->get_row("SELECT * FROM $tablenameOptions WHERE id = '$idToCopy' ");
$cgVersion = $galleryToCopy->Version;

//var_dump('cg version');
//var_dump($cgVersion);

if(!empty($_GET['option_id'])){
    $nextIDgallery = $_GET['option_id'];
}

$uploadFolder = wp_upload_dir();

$FbLikeGoToGalleryLink = '';

if($_GET['cg_copy_start']==0){

    include('copy-gallery-options.php');

}

$copyFullGallery = false;
$copyGalleryPre7 = false;
$setCgCopyType = '';

// V 7 EXTRA
if ($cgVersion < 7) {
    $copyGalleryPre7 = true;
}

if ($cgVersion >= 7) {
    $copyFullGallery = true;
}

if($cgVersion<7 && !empty($_POST['copy_v7'])){
    $copyFullGallery = true;
    $setCgCopyType = 'cg_copy_type_all';
}
// V 7 EXTRA   -- END

$cgCopyType = 'cg_copy_type_options_and_images';

if(!empty($_POST['cg_copy_type'])){
    $cgCopyType = $_POST['cg_copy_type'];
}

if(!empty($_GET['cg_copy_type'])){
    $cgCopyType = $_GET['cg_copy_type'];
}


if($cgCopyType=='cg_copy_type_options'){
    $copyFullGallery = false;
}

// V 7 EXTRA
if ($cgVersion < 7) {
    $cgCopyType = 'cg_copy_type_options';
}

if($setCgCopyType=='cg_copy_type_all'){
    $cgCopyType = 'cg_copy_type_all';
}

// V 7 EXTRA   -- END

if ($copyFullGallery==true) {
    include('copy-gallery-images.php');
}







// unlink files which were only created for copiying
unlink($galleryUpload . '/json/' . $nextIDgallery . '-collect-input-ids-array.json');
unlink($galleryUpload . '/json/' . $nextIDgallery . '-collect-cat-ids-array.json');

// Formular Output für User wird ermittelt
do_action('cg_json_single_view_order',$nextIDgallery);

$fp = fopen($uploadFolder['basedir'] . '/contest-gallery/cg-copying-gallery.txt', 'w');
fwrite($fp, 'cg-copying-gallery');
fclose($fp);

if(empty($_GET['option_id'])){
    $_GET['option_id'] = $nextIDgallery;
}

$galleryCopiedText = '';

if($cgCopyType=='cg_copy_type_options'){
    $galleryCopiedText = 'Only options and forms were copied.';
}
if($cgCopyType=='cg_copy_type_options_and_images'){
    $galleryCopiedText = 'Options, forms and images were copied.';
}

if($cgCopyType=='cg_copy_type_all'){
    $galleryCopiedText = 'Options, forms, images, votes and comments were copied.';
}

if ($cgVersion < 7 && empty($_POST['copy_v7'])){

    echo "<br>";
    echo "<div style='width:937px;background-color:#fff;margin-bottom:0px !important;margin-bottom:0px;padding: 0 10px; border: 1px solid #DFDFDF;text-align:center;'>";
    echo "<h2>You created a new gallery based on a gallery which was created before version 7 update. Only settings were copied.<br/>
        If you copy this new created gallery again images will be also copied then.</h2>";
    echo "</div>";
    echo "<br>";

} else {
    echo "<br>";
    echo "<div style='width:937px;background-color:#fff;margin-bottom:0px !important;margin-bottom:0px;border: 1px solid #DFDFDF;text-align:center;'>";
    echo "<h2>You created a new gallery based on a copy.<br>$galleryCopiedText</h2>";
    echo "</div>";
    echo "<br>";
}

?>
<script>

    var cg_in_process = document.getElementsByClassName('cg_in_process');

    while(cg_in_process.length > 0){
        cg_in_process[0].remove();
    }

</script>


