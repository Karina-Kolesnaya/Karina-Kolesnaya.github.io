document.addEventListener('DOMContentLoaded', () => {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    let lastFocusedElement = null;
    let modal = null;
    let closeButton = null;

    portfolioItems.forEach((item) => {
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');

        item.addEventListener('click', () => openModal(item));
        item.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openModal(item);
            }
        });
    });

    function openModal(item) {
        const image = item.querySelector('.portfolio-item__image');
        const title = item.querySelector('.portfolio-item__title');
        const subtitle = item.querySelector('.portfolio-item__subtitle');
        const extraInfo = item.querySelector('.portfolio-item__info--extra');

        lastFocusedElement = document.activeElement;
        createModal(item, image, title, subtitle, extraInfo);
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        closeButton.focus();
    }

    function createModal(item, image, title, subtitle, extraInfo) {
        if (modal) {
            modal.remove();
        }

        modal = document.createElement('div');
        modal.className = 'portfolio-modal';
        modal.setAttribute('aria-hidden', 'true');

        const dialog = document.createElement('div');
        dialog.className = 'portfolio-modal__dialog';
        dialog.setAttribute('role', 'dialog');
        dialog.setAttribute('aria-modal', 'true');
        dialog.setAttribute('aria-labelledby', 'portfolio-modal-title');

        closeButton = document.createElement('button');
        closeButton.className = 'portfolio-modal__close';
        closeButton.type = 'button';
        closeButton.setAttribute('aria-label', 'Закрыть');
        closeButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path d="M18 6 6 18M6 6l12 12" /></svg>';

        const imageWrap = document.createElement('div');
        imageWrap.className = 'portfolio-modal__image-wrap';
        const modalImage = document.createElement('img');
        modalImage.className = 'portfolio-modal__image';
        modalImage.src = image.currentSrc || image.src;
        modalImage.alt = image.alt;
        imageWrap.appendChild(modalImage);

        const body = document.createElement('div');
        body.className = 'portfolio-modal__body';

        const modalTitle = document.createElement('h2');
        modalTitle.className = 'portfolio-modal__title';
        modalTitle.id = 'portfolio-modal-title';
        modalTitle.textContent = title.textContent;
        body.appendChild(modalTitle);

        if (subtitle) {
            const modalSubtitle = document.createElement('p');
            modalSubtitle.className = 'portfolio-modal__subtitle';
            modalSubtitle.textContent = subtitle.textContent;
            body.appendChild(modalSubtitle);
        }

        if (extraInfo) {
            const description = extraInfo.querySelector('.portfolio-item__description');
            if (description) {
                const modalDescription = document.createElement('div');
                modalDescription.className = 'portfolio-modal__description';
                modalDescription.appendChild(description.cloneNode(true));
                body.appendChild(modalDescription);
            }

            const links = document.createElement('div');
            links.className = 'portfolio-modal__links';
            extraInfo.querySelectorAll('a.portfolio-item__linkbutton').forEach((link) => {
                links.appendChild(link.cloneNode(true));
            });
            body.appendChild(links);
        }

        dialog.append(closeButton, imageWrap, body);
        modal.appendChild(dialog);
        document.body.appendChild(modal);

        closeButton.addEventListener('click', closeModal);
        modal.addEventListener('click', (event) => {
            if (!dialog.contains(event.target)) {
                closeModal();
            }
        });
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
});
