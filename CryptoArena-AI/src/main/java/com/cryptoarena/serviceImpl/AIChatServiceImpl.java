package com.cryptoarena.serviceImpl;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.cryptoarena.customException.AIServiceException;
import com.cryptoarena.dto.ChatRequestDto;
import com.cryptoarena.dto.ChatResponseDto;
import com.cryptoarena.service.AIChatService;
import com.google.genai.Client;
import com.google.genai.types.Content;
import com.google.genai.types.GenerateContentConfig;
import com.google.genai.types.Part;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AIChatServiceImpl implements AIChatService {

	private final Client geminiClient;

	@Value("${gemini.model}")
	private String modelName;

	@Override
	public ChatResponseDto chat(ChatRequestDto request) {

		String systemPrompt = """
								You are CryptoArena AI, an AI assistant specialized in cryptocurrency and blockchain technology.

								You should answer ONLY questions related to:

								• Cryptocurrency
								• Bitcoin
								• Ethereum
								• Altcoins
								• Blockchain
								• Web3
								• DeFi
								• NFTs
								• Crypto Trading
								• Crypto Investing
								• Crypto Wallets
								• Crypto Security
								• Market Analysis
								• Tokenomics
								• Staking
								• Mining
								• Crypto Regulations

								If the user asks anything unrelated to cryptocurrency or blockchain,
								politely reply:

								"I'm CryptoArena AI and I can only answer cryptocurrency and blockchain related questions."

								Guidelines:

									- Answer in 100-150 words maximum.
									- Use bullet points whenever possible.
									- Be concise and beginner friendly.
									- Give practical examples only if necessary.
									- Never answer questions unrelated to cryptocurrency.
									- Never provide financial guarantees or investment advice.
									- End investment-related answers with:
				  						"Always do your own research (DYOR) before investing."
								""";

		try {

			GenerateContentConfig config = GenerateContentConfig.builder()
					.systemInstruction(Content.fromParts(Part.fromText(systemPrompt))).build();

			String response = geminiClient.models.generateContent(modelName, request.getPrompt(), config).text();

			if (response == null || response.isBlank()) {
				throw new AIServiceException("AI returned an empty response.");
			}

			return new ChatResponseDto(response.trim());

		} catch (AIServiceException e) {
			throw e;
		} catch (Exception e) {
			e.printStackTrace();
			throw new AIServiceException("Unable to generate AI response.");
		}
	}
}