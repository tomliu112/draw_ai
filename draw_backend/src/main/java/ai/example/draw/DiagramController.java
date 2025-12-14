package ai.example.draw;

import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class DiagramController {

    private final ChatClient chatClient;
    public DiagramController(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    @PostMapping(value = "/generate", produces = MediaType.APPLICATION_XML_VALUE)
    public ResponseEntity<String> generate(@RequestBody Map<String,String> body) {
        System.out.println(body.get("prompt"));
        String prompt = body.getOrDefault("prompt", "Generate a React architecture diagram: Entry, App, Router, Components, State, API, Services, CI/CD");

//        String system = """
//You are a diagram generator. Output ONLY a valid draw.io <mxfile> XML document.
//Do NOT output any explanation, markdown, or code fences.
//The output must start with <mxfile and end with </mxfile>.
//Use reasonable layout and include nodes/edges for the requested description. And add as=\"geometry\" in every <mxGeometry>""";

        String raw = chatClient.prompt()
                //.system(system)
                .user("根据提示：" + prompt+"，创建 draw.io xml 格式输出 , 输出只能是以<mxfile> 开头，以</mxfile>结尾，不要包含额外信息，也不要在xml中加入注释信息")
                .call()
                .content();
        System.out.println(raw);

        int s = raw.indexOf("<mxfile");
        int e = raw.lastIndexOf("</mxfile>");
        if (s >= 0 && e >= 0) {
            String xml=
             raw.substring(s, e + "</mxfile>".length());
            System.out.println(xml);
            return ResponseEntity.ok(xml);

        }




        return ResponseEntity.ok("<mxfile><diagram><mxGraphModel><root><mxCell id=\"0\"/></root></mxGraphModel></diagram></mxfile>");
    }
}
