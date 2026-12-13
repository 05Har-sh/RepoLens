package RepoLens.backend.service;

import RepoLens.backend.entity.UserEntity;
import RepoLens.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.encrypt.TextEncryptor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final TextEncryptor textEncryptor;

    @Transactional(readOnly = true)
    public UserEntity requiredById(UUID id) {
        return userRepository.findById(id).orElseThrow(() ->new RuntimeException("user " + id + " not found"));
    }

    public String decryptAccessToken(UserEntity user) {
        return textEncryptor.decrypt(user.getAccessToken());
    }
}
