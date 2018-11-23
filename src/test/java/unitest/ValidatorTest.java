package unitest;

import eu.dnetlib.repo.manager.service.config.RepoManagerContextLoaderListener;
import eu.dnetlib.repo.manager.service.utils.OaiTools;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.junit4.SpringJUnit4ClassRunner;
import org.springframework.test.context.web.WebAppConfiguration;

@RunWith(SpringJUnit4ClassRunner.class)
@ContextConfiguration(classes = RepoManagerContextLoaderListener.class)
//@WebAppConfiguration
public class ValidatorTest {


    @Test
    public void identiFy(){

        String url = "https://repozitorij.srce.unizg.hr/oai";


        System.out.println("Identify repository with url : " + url);
        try {
            System.out.println(OaiTools.identifyRepository(url));
        } catch (Exception e) {
            System.out.println(e);
        }
    }


}
