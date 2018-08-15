<?php
if(!defined('ABSPATH')){exit;}


$checkCGMailResult = 0;


if(!empty($checkCgMail)){
    if($checkCgMail->Confirmed==1){
        $checkCGMailResult=1;
    }
}


if(!empty($checkWpMail)){
        $checkCGMailResult=1;
}

if(empty($checkWpMail) AND $checkCGMailResult==0){


        $Subject = $mailConfSettings->Header;
        $Admin = $mailConfSettings->Admin;
        $Reply = $mailConfSettings->Reply;
        $cc = $mailConfSettings->CC;
        $bcc = $mailConfSettings->BCC;
        $contentMail = nl2br(@$mailConfSettings->Content);
        $Msg = $contentMail;

        $url = $mailConfSettings->URL;
        if(!empty($url)){
            $url = (strpos($url,'?')) ? $url.'&' : $url.'?';
        }

        $posUrl = strtolower('$url$');

        $urlCheck = (stripos($contentMail,$posUrl)) ? 1 : 0;

        $codedMail =md5($userMail);

        $confirmationUrl = '';
        if($urlCheck==1){

            $confirmationUrl = $url."confirmation_code=$codedMail";
            $Msg = str_ireplace($posUrl, $confirmationUrl, $contentMail);

        }


        $headers = array();
        $headers[] = "From: $Admin <". strip_tags(@$Reply) . ">\r\n";
        $headers[] = "Reply-To: ". strip_tags(@$Reply) . "\r\n";

        if(strpos($cc,';')){
            $cc = explode(';',$cc);
            foreach($cc as $ccValue){
                $ccValue = trim($ccValue);
                $headers[] = "CC: $ccValue\r\n";
            }
        }
        else{
            $headers[] = "CC: $cc\r\n";
        }

        if(strpos($bcc,';')){
            $bcc = explode(';',$bcc);
            foreach($bcc as $bccValue){
                $bccValue = trim($bccValue);
                $headers[] = "BCC: $bccValue\r\n";
            }
        }
        else{
            $headers[] = "BCC: $bcc\r\n";
        }

        $headers[] = "MIME-Version: 1.0\r\n";
        $headers[] = "Content-Type: text/html; charset=utf-8\r\n";


        @wp_mail($userMail, $Subject, $Msg, $headers);


        if(!empty($checkCgMail)){
            $wpdb->update(
                "$tablename_mails_collected",
                array(
                    'Timestamp' => time(),
                    'Link' => $confirmationUrl
                    ),
                array('Mail' => $userMail),
                array('%d','%s'),
                array('%s')
            );

        }
        else{

            $wpdb->query( $wpdb->prepare(
                "
									INSERT INTO $tablename_mails_collected
									( id, GalleryID, Mail, Hash, 
									Confirmed, Timestamp, Link)
									VALUES ( %s,%d,%s,%s,
									%d,%d,%s ) 
								",
                '',$galeryID,$userMail,$codedMail,
                0,time(),$confirmationUrl
            ));

        }


}


?>